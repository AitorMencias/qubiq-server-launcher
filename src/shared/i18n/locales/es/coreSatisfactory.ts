import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Satisfactory: su API, partidas, ajustes y mods.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreSatisfactory = {
  'core.sf.runFirst.listSessions': 'Hay que arrancar el servidor para ver las partidas.',
  'core.sf.runFirst.createGame': 'Hay que arrancar el servidor para crear una partida.',
  'core.sf.runFirst.loadSave': 'Hay que arrancar el servidor para cargar una partida.',
  'core.sf.runFirst.saveNow': 'Hay que arrancar el servidor para guardar la partida.',
  'core.sf.runFirst.deleteSave': 'Hay que arrancar el servidor para borrar un guardado.',
  'core.sf.runFirst.deleteSession': 'Hay que arrancar el servidor para borrar una partida.',
  'core.sf.runFirst.getOptions': 'Hay que arrancar el servidor para ver los ajustes.',
  'core.sf.runFirst.setOptions': 'Hay que arrancar el servidor para cambiar los ajustes.',
  'core.sf.runFirst.getGameRules': 'Hay que arrancar el servidor para ver las reglas de la partida.',
  'core.sf.runFirst.setGameRules': 'Hay que arrancar el servidor para cambiar las reglas de la partida.',
  'core.sf.runFirst.setClientPassword':
    'Hay que arrancar el servidor para cambiar la contraseña de los jugadores.',
  'core.sf.onlySatisfactory': 'Esta operación solo existe para servidores de Satisfactory.',
  'core.sf.session.needsName': 'La partida necesita un nombre.',
  'core.sf.session.deleteLoaded':
    'Esa es la partida que está cargada. Carga otra antes de borrarla, para no quedarte sin ninguna.',
  'core.sf.mods.already': 'Ese mod ya está en este servidor.',
  'core.sf.mods.installingLoader': 'Instalando SML, el cargador de mods',
  'core.sf.mods.notHere': 'Ese mod no está en este servidor.',
  'core.sf.mods.noLoaderVersion': 'No hay ninguna versión de SML que se pueda instalar.',
  'core.sf.mods.noServerAnymore': '{mod} ya no publica versión para servidor.',
  'core.sf.mods.removeModsFirst': 'Quita antes los mods: sin SML no se cargaría ninguno.',
  'core.sf.mods.notOnDisk': 'No está en la carpeta del servidor.',
  'core.sf.portBusy':
    'El puerto {port} ya está ocupado por otro programa. Cámbialo en Configuración → Conexión, o cierra lo que lo esté usando.',
  'core.sf.reliablePortBusy':
    'El puerto {port}, que Satisfactory usa siempre para su mensajería, está ocupado. Casi seguro que ya tienes otro servidor de Satisfactory en marcha: solo puede haber uno a la vez, porque ese puerto no se puede cambiar. Para el otro y vuelve a intentarlo.',
  'core.sf.exitedOnStart': 'El servidor se cerró al arrancar (código {code}).',
  'core.sf.noAnswer': 'El servidor no llegó a responder. Revisa el registro de la consola.',
  'core.sf.passwordShort': 'La contraseña de administrador tiene que tener al menos 4 caracteres.',
  'core.sf.install.downloading': 'Descargando Satisfactory de Steam (unos 15 GB la primera vez)',
  'core.sf.install.firstStart': 'Arrancando el servidor por primera vez',
  'core.sf.install.claiming': 'Poniéndole nombre y contraseña al servidor',
  'core.sf.install.creatingSession': 'Creando la partida {session}',
  'core.sf.missingExe': 'Falta el ejecutable del servidor. Reinstálalo desde Configuración → Servidor.',
  'core.sf.notResponding': 'El servidor no responde.',
  'core.sf.noSession': 'El servidor está arrancado pero sin partida cargada.',
  'core.sf.sessionNotLoaded': 'La partida no terminó de cargarse.',
  'core.sf.log.joined': '{player} ha entrado en la partida',
  'core.sf.log.directIp':
    'Alguien ha intentado entrar con una conexión directa por IP y el juego lo ha rechazado. Hay que añadir el servidor desde Satisfactory: Servidores → Añadir servidor, con la dirección que da la app.',
  'core.sf.log.stopping': 'Cerrando el servidor a petición de la app…',
  'core.sf.log.apiReady': 'Panel del servidor listo. Cargando la partida…',
  'core.sf.log.sml': 'Cargador de mods SML {version} en marcha.',
  'core.sf.log.modLoaded': 'Mod cargado: {mod} {version}',
  'core.sf.diag.portTitle': 'El puerto ya está ocupado',
  'core.sf.diag.portDetail':
    'Otro programa está usando ese puerto, o hay otro servidor de Satisfactory en marcha (solo puede haber uno: el puerto 8888 de la mensajería del juego es siempre el mismo). Cambia el puerto en Configuración → Conexión o para el otro servidor.',
  'core.sf.diag.crashedTitle': 'El servidor ha fallado',
  'core.sf.diag.crashedDetail':
    'El juego se ha cerrado por un error interno. Si se repite, prueba a reinstalarlo desde Configuración → Servidor: comprueba los ficheros sin volver a descargarlo todo.',
  'core.sf.diag.memoryTitle': 'El equipo se ha quedado sin memoria',
  'core.sf.diag.memoryDetail':
    'Satisfactory pide 8 GB libres, y 16 con partidas grandes o más de cuatro jugadores. Cierra otros programas (o el juego, si lo tienes abierto en este mismo equipo) y vuelve a arrancarlo.',
  'core.sf.diag.unknownTitle': 'El servidor se cerró inesperadamente',
  'core.sf.diag.unknownDetail':
    'Código de salida {code}. Mira las últimas líneas de la consola para ver qué pasó.',
  'core.sf.api.claimed': 'Este servidor ya está reclamado: hace falta la contraseña de administrador.',
  'core.sf.api.wrongPassword': 'La contraseña de administrador no es la de este servidor.',
  'core.sf.api.noPermission': 'La app no tiene permisos suficientes en este servidor.',
  'core.sf.api.expired': 'La sesión con el servidor ha caducado. Se volverá a entrar sola.',
  'core.sf.api.notClaimed': 'El servidor todavía no está reclamado.',
  'core.sf.api.sessionRunning': 'Hay una partida en marcha en el servidor.',
  'core.sf.api.timeout': 'El servidor no respondió a tiempo.',
  'core.sf.api.unreadable': 'El servidor respondió algo que no se entiende ({status}).',
  'core.sf.ficsit.error': 'ficsit.app ha contestado con un error ({status}).',
  'core.sf.ficsit.empty': 'ficsit.app no ha devuelto nada.',
  'core.sf.ficsit.unreachable': 'No se ha podido consultar ficsit.app: {message}',
  'core.sf.ficsit.anonymous': 'anónimo',
  'core.sf.ficsit.clientOnly':
    'Solo publica versión para el juego, no para servidor: es un mod de cliente y cada jugador se lo instala en el suyo.',
  'core.sf.ficsit.noVersion': 'El mod {mod} no tiene ninguna versión publicada que se pueda instalar.',
  'core.sf.ficsit.noServerVersion':
    '{mod} no publica versión para servidor dedicado: es un mod de cliente y cada jugador se lo instala en el suyo.',
  'core.sf.ficsit.noDedicated': '{mod} no tiene versión para servidor dedicado.',
  'core.sf.log.sessionLoaded': 'Partida cargada.',
} as const satisfies Record<string, string | Plural>
