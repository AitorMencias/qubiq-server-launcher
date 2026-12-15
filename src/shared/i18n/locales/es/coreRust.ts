import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Rust: arranque, consola remota, ajustes, borrado, moderación y Oxide.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreRust = {
  'core.rust.sizeRange': 'El tamaño del mapa tiene que estar entre {min} y {max} metros.',
  'core.rust.seedRange': 'La semilla tiene que ser un número entre 1 y {max}.',
  'core.rust.unknownSetting': 'Rust no tiene ningún ajuste que se llame {key}.',
  'core.rust.install.downloading': 'Descargando Rust de Steam (unos 5,5 GB la primera vez)',
  'core.rust.install.reapplyOxide': 'Volviendo a poner Oxide',
  'core.rust.missingExe': 'Falta el ejecutable del servidor. Reinstálalo desde Configuración → Servidor.',
  'core.rust.rconPortBusy':
    'El puerto {port} (TCP), que usa la app para hablar con el servidor, lo tiene ocupado otro programa. Cambia el puerto del servidor en Configuración → Conexión.',
  'core.rust.stopWhileGenerating':
    'Rust no atiende la orden de parar mientras genera el mapa. Se parará, guardando, en cuanto termine: con un mapa grande, unos minutos.',
  'core.rust.portOpenSilent':
    'El servidor tiene su puerto abierto pero todavía no contesta. Suele ser que aún está generando el mapa.',
  'core.rust.notListed':
    'Steam no tiene registrado ningún servidor de Rust en tu dirección. Si acabas de arrancarlo, dale un minuto: el alta la hace el servidor hacia fuera en cuanto termina el mapa. La prueba de verdad es que entre alguien de otra red.',
  'core.rust.log.ready': 'Mapa cargado. El servidor ya acepta jugadores.',
  'core.rust.log.preparingMap':
    'Preparando el mapa ({size} m, semilla {seed}). Si es nuevo, generarlo tarda unos minutos.',
  'core.rust.log.loadingSave': 'Recuperando lo construido ({count} objetos del mapa)…',
  'core.rust.log.steamReady': 'Conectado con Steam: el servidor ya sale en la lista del juego.',
  'core.rust.log.saving': 'Guardando el mapa…',
  'core.rust.log.stopping': 'Cerrando el servidor…',
  'core.rust.log.rconBadPassword':
    'Algo ha intentado entrar en la consola remota del servidor con una contraseña que no es.',
  'core.rust.log.oxideLoading': 'Cargando Oxide, el cargador de plugins…',
  'core.rust.log.oxideCompiler': 'Oxide está descargando su compilador (solo la primera vez).',
  'core.rust.log.pluginLoaded': 'Plugin en marcha: {plugin} (versión {version}).',
  'core.rust.log.pluginBroken':
    'El plugin {plugin} no compila con esta versión de Rust: no va a funcionar. Busca si hay versión nueva en Configuración → Plugins.',
  'core.rust.diag.cleanTitle': 'El servidor se ha cerrado',
  'core.rust.diag.cleanDetail':
    'Se cerró con normalidad, guardando el mapa (alguien mandó «quit» por la consola).',
  'core.rust.diag.portTitle': 'El puerto ya está ocupado',
  'core.rust.diag.portDetail':
    'Otro programa está usando alguno de los puertos del servidor (el de juego o los dos siguientes). Cambia el puerto en Configuración → Conexión o cierra lo que lo esté usando.',
  'core.rust.diag.memoryTitle': 'El equipo se ha quedado sin memoria',
  'core.rust.diag.memoryDetail':
    'Rust es el más pesado de todos: un mapa mediano usa más de 4 GB solo arrancar. Cierra lo que puedas —incluidos otros servidores— o elige un mapa más pequeño en el próximo borrado.',
  'core.rust.diag.oxideTitle': 'Oxide no encaja con esta versión de Rust',
  'core.rust.diag.oxideDetail':
    'El cargador de plugins es de otra versión del juego. Mira Configuración → Plugins: si ya ha salido la Oxide nueva se puede volver a poner, y si no, quitarlo deja el servidor como vino de Steam.',
  'core.rust.diag.unknownTitle': 'El servidor se cerró inesperadamente',
  'core.rust.diag.unknownDetail':
    'Código de salida {code}. Mira las últimas líneas de la consola para ver qué pasó.',
  'core.rust.log.saved': 'Mapa guardado.',
  'core.rust.oxide.noLatest': 'uMod no dice cuál es la última versión de Oxide. Inténtalo más tarde.',
  'core.rust.oxide.notLatestBuild':
    'El servidor no está en la última versión de Rust, y Oxide solo sale para la última. Actualiza antes el servidor desde Configuración → Servidor.',
  'core.rust.oxide.onlyPublic':
    'Oxide solo se instala sobre la versión de siempre de Rust, no sobre ramas de prueba.',
  'core.rust.oxide.notYet':
    'Todavía no ha salido Oxide para la versión de Rust de este mes. Suele tardar unas horas tras el parche; mientras tanto el servidor funciona, pero sin plugins.',
  'core.rust.oxide.badPackage':
    'El paquete de Oxide no trae lo que se esperaba. No se ha tocado nada del servidor.',
  'core.rust.umod.unknownAuthor': 'autor desconocido',
  'core.rust.umod.notDirect': 'uMod no lo reparte directamente: hay que conseguirlo en su página.',
  'core.rust.umod.badName': '{name} no es un nombre de plugin válido.',
  'core.rust.umod.unknown': 'uMod no tiene ningún plugin de Rust que se llame {name}.',
  'core.rust.umod.notDirectNamed': 'uMod no reparte {name} directamente: hay que conseguirlo en su página.',
  'core.rust.umod.hashMismatch':
    'El fichero de {name} no coincide con el que publica uMod. No se ha instalado.',
  'core.rust.onlyRust': 'Esta operación solo existe para servidores de Rust.',
  'core.rust.playerGone': '{player} ya no está en el servidor.',
  'core.rust.plugin.missingOnDisk': 'No está en la carpeta de plugins. ¿Se ha borrado a mano?',
  'core.rust.plugin.manualHelp':
    'Lo has puesto tú en la carpeta, no desde uMod. Oxide lo carga igual y se puede apagar o quitar desde aquí, pero la app no sabe de dónde viene y no puede avisar de versiones nuevas.',
  'core.rust.oxide.waiting':
    'La última actualización de Rust ha quitado Oxide y todavía no ha salido la versión para este mes. Mientras tanto el servidor funciona, pero sin plugins. Vuelve a mirar en unas horas: en cuanto salga, se pone de un botón.',
  'core.rust.oxide.finding': 'Buscando la Oxide de esta versión de Rust',
  'core.rust.umod.downloading': 'Descargando {name} de uMod',
  'core.rust.plugin.manual': 'puesto a mano',
  'core.rust.wipe.inProgress': 'Ya hay un borrado en marcha en este servidor.',
  'core.rust.wipe.restarting': 'El servidor se reinicia ahora para empezar un mapa nuevo.',
  'core.rust.wipe.stopping': 'Parando el servidor',
  'core.rust.wipe.logStopping': 'Borrado del mapa: parando el servidor.',
  'core.rust.wipe.backingUp': 'Guardando una copia del mapa actual',
  'core.rust.wipe.checkingUpdate': 'Mirando si hay versión nueva de Rust',
  'core.rust.wipe.logUpdating': 'Borrado del mapa: actualizando Rust.',
  'core.rust.wipe.deleting': 'Borrando el mapa',
  'core.rust.wipe.starting': 'Arrancando con el mapa nuevo',
  'core.rust.wipe.scheduledStart': 'Ha salido el parche del mes: empieza el borrado programado.',
  'core.rust.wipe.scheduledFailed': 'El borrado programado ha fallado: {message}',
  'core.rust.settingRange': '{name} tiene que estar entre {min} y {max}.',
  'core.rust.badSteamId': 'Eso no es un identificador de Steam: son 17 cifras que empiezan por 7656.',
  'core.rust.offlineBanNeedsId':
    'Con el servidor parado se veta por identificador de Steam: 17 cifras que empiezan por 7656.',
  'core.rust.kickNeedsRunning': 'Para echar a alguien el servidor tiene que estar en marcha.',
  'core.rust.notOnServer': 'Ya no está en el servidor.',
  'core.rust.plugins.removeFirst': 'Quita antes los plugins: sin Oxide no se cargaría ninguno.',
  'core.rust.oxide.removing': 'Borrando los ficheros de Oxide',
  'core.rust.oxide.restoring': 'Devolviendo los ficheros originales del juego',
  'core.rust.oxide.waitingShort':
    'Oxide está esperando a su versión de este mes: hasta que salga no se cargaría ningún plugin.',
  'core.rust.plugins.notHere': 'Ese plugin no está en este servidor.',
  'core.rust.wipe.done': {
    one: 'Borrado del mapa hecho ({count} fichero).',
    other: 'Borrado del mapa hecho ({count} ficheros).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Borrado del mapa hecho ({count} fichero, planos incluidos).',
    other: 'Borrado del mapa hecho ({count} ficheros, planos incluidos).'
  },
  'core.rust.ban.defaultReason': 'Vetado desde QubiQ',
  'core.rust.wipe.updating': 'Actualizando Rust',
  'core.rust.kick.defaultReason': 'Expulsado',
} as const satisfies Record<string, string | Plural>
