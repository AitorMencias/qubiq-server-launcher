import type {
  CreateInstanceRequest,
  Diagnosis,
  GameId,
  InstanceManifest,
  LogLevel,
  ManifestChanges
} from '@shared/types'
import type { InstallableVersion, UpdateCheck } from '@shared/games'
import type { JournalModeration } from '@shared/journal'

/**
 * Contrato de un juego (Hoja de ruta multijuego, fase 0).
 *
 * El núcleo no sabe nada de Minecraft ni de ningún otro juego: sabe crear una
 * instancia, arrancar un proceso, pararlo, copiar carpetas y exponer una
 * conexión. Lo que cambia de un juego a otro lo declara su adaptador.
 *
 * Se diseñó a la vez contra Minecraft y contra Satisfactory (sobre papel) para
 * que no saliera con forma de Minecraft: si una pieza no tenía sentido para los
 * dos, no entraba aquí.
 */

/** Cómo se lanza el servidor ya instalado. Se recalcula en cada arranque. */
export interface LaunchSpec {
  command: string
  args: string[]
  cwd: string
  /** Variables de entorno añadidas a las de la app (Valheim necesita `SteamAppId`). */
  env?: Record<string, string>
  /**
   * Los argumentos ya van entrecomillados como los quiere el programa y no hay
   * que tocarlos. Solo para cmd, que tiene sus propias reglas de comillas.
   */
  verbatimArguments?: boolean
  /**
   * Al cerrar a la fuerza, matar también a los hijos. Hace falta cuando lo que
   * se lanza es un intermediario (cmd con un .bat) y el servidor es su hijo:
   * matar solo al intermediario dejaría el servidor vivo y sin control.
   */
  killTree?: boolean
  /**
   * El servidor escribe cada línea dos veces y hay que tirar la repetida.
   *
   * Lo estrena Rust: medido, un tercio de sus líneas salen dos veces seguidas
   * (o con otra en medio), y no es la tubería, porque en su propio fichero de
   * registro pasa igual. Sin esto la consola sale doblada.
   */
  dropEchoes?: boolean
}

/**
 * Cómo se para un servidor sin perder partida.
 *
 * Windows no tiene señales: matar el proceso es siempre abrupto. Cada juego
 * declara su vía limpia y el supervisor la ejecuta (`runtime/stop.ts`); matar
 * el proceso solo llega tras agotar el plazo de gracia.
 *
 * - `stdin`: una orden por la entrada estándar (Minecraft, Project Zomboid).
 * - `ctrl-break`: la señal de consola (Valheim, Enshrouded). Ctrl+C no sirve:
 *   el proceso hereda la orden de ignorarlo (ANALISIS.md §19.14).
 * - `rcon` / `webrcon`: una orden por la consola remota (Factorio, Rust).
 * - `api`: una llamada a la API del propio servidor (Satisfactory).
 */
export type StopStrategy = (
  | { kind: 'stdin'; command: string }
  | {
      kind: 'ctrl-break'
      /**
       * Cada cuánto se repite la señal mientras el proceso siga vivo.
       *
       * Hay juegos que la ignoran mientras arrancan: Valheim no la atiende
       * hasta que termina de generar el mundo. Sin repetirla, pulsar Parar en
       * ese momento acabaría matando el proceso al agotarse el plazo.
       */
      retryEveryMs?: number
    }
  | {
      kind: 'rcon'
      host?: string
      port: number
      password: string
      command: string
      /**
       * false en los servidores que no devuelven el eco del paquete terminador
       * de Source RCON (Factorio). Sin esto, la orden de parada se queda
       * esperando un eco que no llega.
       */
      terminatorEcho?: boolean
    }
  | { kind: 'webrcon'; host?: string; port: number; password: string; command: string }
  | { kind: 'api'; request: () => Promise<void> }
) & {
  /** Cuánto se espera a que cierre solo. Por defecto 60 s. */
  graceMs?: number
  /**
   * Lo que se dice en la consola si se pide parar mientras el servidor aún
   * arranca y el juego no atiende la orden hasta terminar (Rust, generando el
   * mapa). Sin esto parecería que el botón no hace nada.
   */
  whileStarting?: string
}

/** Lo que se extrae de una línea del registro del servidor. */
export interface ParsedEvent {
  level: LogLevel
  text: string
  /** Servidor listo para aceptar jugadores. */
  ready?: boolean
  playerJoined?: string
  playerLeft?: string
  chat?: { player: string; message: string }
  /**
   * El juego ha terminado de guardar la partida. Va al historial del servidor;
   * varias líneas seguidas del mismo guardado cuentan como uno.
   */
  saved?: boolean
  /**
   * Una moderación que cuenta el propio registro (Minecraft: «Kicked Steve»,
   * «Made Steve a server operator»). Así se apunta la hecha desde la consola o
   * desde dentro del juego, no solo la de los botones de la app. Los juegos
   * que moderan escribiendo ficheros o por RCON la apuntan en su servicio.
   */
  moderation?: { action: JournalModeration; player: string; by?: string; reason?: string }
  /**
   * Código con el que se entra en los juegos que se conectan por relé (Valheim
   * con crossplay). Se genera en cada arranque y solo se sabe por el registro.
   */
  joinCode?: string
  diagnosis?: Diagnosis
  /**
   * Línea que no sale en la consola del usuario.
   *
   * Hay juegos cuyo registro es casi todo ruido del motor (Satisfactory escribe
   * cientos de avisos internos por arranque). Se sigue guardando para
   * diagnosticar un cierre inesperado, pero enseñarla entera haría la consola
   * inservible.
   */
  hidden?: boolean
}

/**
 * Lo que se le puede preguntar a un servidor en marcha.
 *
 * Minecraft lo cuenta todo por el registro, pero Satisfactory no cuenta nada:
 * si está listo y cuánta gente hay dentro solo lo dice su API. Por eso el
 * núcleo pregunta cada pocos segundos a los juegos que lo necesitan.
 */
export interface LiveStatus {
  /** Hay partida cargada y se puede entrar. */
  ready?: boolean
  /** Cuántos jugadores hay dentro, si el juego lo dice. */
  playerCount?: number
  /**
   * Y quiénes son, cuando el juego los sabe nombrar.
   *
   * Es la lista completa, no un cambio: sustituye a la que hubiera. La estrena
   * Project Zomboid, que da la lista entera por RCON cada vez que se le
   * pregunta. Eso vale más que ir sumando y restando nombres según el registro,
   * donde basta perder una línea para que la lista quede mal hasta el siguiente
   * arranque.
   */
  players?: string[]
}

/** Lo mínimo del supervisor que necesita un juego (p. ej. para copias en caliente). */
export interface SupervisorHandle {
  readonly isRunning: boolean
  sendCommand(command: string): void
  waitForLog(pattern: RegExp, timeoutMs: number): Promise<boolean>
  /** Espera a una línea que el `parseLine` del juego marque con `saved`. */
  waitForSave(timeoutMs: number): Promise<boolean>
}

export type ProgressFn = (phase: string, progress: number | null, detail?: string) => void

/** Estado del servidor tal como lo ve un cliente del juego desde esta máquina. */
export interface PingResult {
  ok: boolean
  motd?: string
  versionName?: string
  playersOnline?: number
  playersMax?: number
  latencyMs?: number
  error?: string
}

export interface ExternalCheckResult {
  reachable: boolean
  motd?: string
  playersOnline?: number
  playersMax?: number
  error?: string
}

export interface GameAdapter<
  M extends InstanceManifest = InstanceManifest,
  R extends CreateInstanceRequest = CreateInstanceRequest
> {
  readonly id: GameId

  // --- Creación e instalación ------------------------------------------------

  /**
   * Valida lo pedido y calcula los datos propios del juego, ANTES de tocar el
   * disco: una petición no válida no debe dejar un servidor a medio crear.
   */
  prepareCreate(request: R, name: string): Promise<M['data']>

  /** Escribe los ficheros iniciales (configuración, condiciones aceptadas). */
  writeInitialFiles(manifest: M, request: R): Promise<void>

  /** Descarga e instala. Devuelve los datos que cambien (p. ej. el build real). */
  install(manifest: M, onProgress: ProgressFn): Promise<Partial<M['data']> | void>

  /** Ajustes derivados al cambiar el manifiesto (p. ej. flags de memoria). */
  applyChanges?(current: M, next: M, changes: ManifestChanges): M

  /**
   * Compara lo instalado con lo publicado. Sin esto el juego no avisa de
   * actualizaciones. Actualizar es volver a llamar a `install` con el servidor
   * parado.
   */
  checkUpdate?(manifest: M): Promise<UpdateCheck>

  /**
   * Versiones a las que se puede llevar este servidor, de más nueva a más
   * vieja. En Minecraft son versiones del juego; en los juegos de Steam, las
   * ramas que publica el estudio.
   *
   * Va aparte de `checkUpdate` porque responden a preguntas distintas: aquella
   * dice si conviene actualizar, y esta enseña todo el abanico, incluido volver
   * atrás.
   */
  listVersions?(manifest: M): Promise<InstallableVersion[]>

  /**
   * Qué hay que cambiar en el manifiesto para pasar a esa versión. Valida el
   * identificador: cambiarla es reinstalar, y hacerlo con una versión que no
   * existe dejaría el servidor sin ejecutable.
   *
   * No toca el disco: de instalar se encarga `install` justo después.
   */
  prepareVersionChange?(manifest: M, versionId: string): Promise<Partial<M['data']>>

  // --- Ejecución -------------------------------------------------------------

  launch(manifest: M): Promise<LaunchSpec>
  stop(manifest: M): StopStrategy

  /**
   * Manda un comando al servidor en marcha, cuando no vale la entrada estándar.
   *
   * Sin esto, el núcleo escribe en el stdin del proceso, que es lo que entienden
   * Minecraft y Project Zomboid. Factorio no puede: su ejecutable es de
   * subsistema GUI y no tiene entrada estándar, así que lo manda por RCON y
   * devuelve lo que conteste, para que salga en la consola.
   */
  sendCommand?(manifest: M, command: string): Promise<string>
  parseLine(raw: string): ParsedEvent
  diagnoseExit(code: number | null, recentLines: string[]): Diagnosis

  /**
   * Pregunta al servidor en marcha cómo va. Solo para juegos que no lo cuentan
   * por el registro; sin esto, «listo» y los jugadores salen de `parseLine`.
   */
  poll?(manifest: M): Promise<LiveStatus>
  /** Cada cuánto se le pregunta. Por defecto, 5 s. */
  pollIntervalMs?: number

  // --- Copias de seguridad ---------------------------------------------------

  /**
   * Rutas (relativas a la carpeta del servidor) que forman una copia. Vacío
   * significa que aún no hay nada que guardar.
   */
  backupEntries(manifest: M): Promise<string[]>

  /** Carpetas que se retiran antes de restaurar una copia. */
  restoreTargets(manifest: M): Promise<string[]>

  /** Versión y variante que se anotan en la copia. */
  backupMeta(manifest: M): { version: string; variant?: string }

  /**
   * Qué cambiar en el manifiesto después de restaurar, cuando lo restaurado
   * depende de algo que el manifiesto guarda.
   *
   * Lo estrena Rust: el mapa se busca por su tamaño y su semilla, que están en
   * el manifiesto. Una copia de antes de un borrado trae el mapa de la semilla
   * anterior, y sin esto el servidor no lo encontraría y generaría otro.
   */
  afterRestore?(manifest: M): Promise<Partial<M['data']> | void>

  /**
   * Deja la partida consistente en disco y, si el juego lo permite, suspende el
   * guardado automático. Devuelve false si el servidor no lo confirmó a tiempo.
   * Sin esto no se permiten copias en caliente.
   */
  holdSaves?(manifest: M, supervisor: SupervisorHandle): Promise<boolean>
  resumeSaves?(manifest: M, supervisor: SupervisorHandle): void

  // --- Red -------------------------------------------------------------------

  /** Consulta local del estado, con el protocolo del propio juego. */
  ping(manifest: M): Promise<PingResult>

  /**
   * Pide a un servicio externo que intente entrar desde internet.
   *
   * No todos pueden: para que exista una comprobación honesta hace falta que
   * alguien de fuera sepa hablar ese protocolo. Un juego que no la tenga lo
   * declara con la capacidad `externalCheck` y explica en su lugar cómo
   * comprobarlo de verdad.
   */
  checkFromInternet?(host: string, port: number): Promise<ExternalCheckResult>
}
