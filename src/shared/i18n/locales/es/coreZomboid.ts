import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Project Zomboid: arranque, RCON, cuentas, ajustes y mods del taller.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreZomboid = {
  'core.pz.presetMissing':
    'El juego no trae el preajuste de dificultad {file}. Reinstala el servidor desde Configuración → Servidor.',
  'core.pz.firstStart.exited':
    'El servidor se cerró durante su primer arranque. Mira el registro de la instancia.',
  'core.pz.firstStart.timeout':
    'El servidor no ha llegado a arrancar en diez minutos. Prueba a reinstalarlo desde Configuración → Servidor.',
  'core.pz.firstStart.generating': 'Generando el mundo ({seconds} s)',
  'core.pz.firstStart.stopping': 'Guardando y parando el servidor',
  'core.pz.adminPasswordShort':
    'La contraseña de administrador tiene que tener al menos {min} caracteres: con ella se manda sobre la partida entera.',
  'core.pz.adminPasswordChars': 'La contraseña de administrador no puede llevar espacios ni comillas.',
  'core.pz.serverPasswordShort': 'La contraseña del servidor tiene que tener al menos {min} caracteres.',
  'core.pz.needDifficulty': 'Hay que elegir una dificultad para la partida.',
  'core.pz.install.downloading': 'Descargando Project Zomboid de Steam (unos 6,7 GB la primera vez)',
  'core.pz.install.firstStart': 'Arrancando el servidor por primera vez',
  'core.pz.install.applying': 'Aplicando lo que elegiste',
  'core.pz.missingJava':
    'Falta el Java que trae el servidor de Zomboid. Reinstálalo desde Configuración → Servidor.',
  'core.pz.rconSilent': 'El servidor está en marcha, pero no contesta a la consola.',
  'core.pz.log.joining': '{player} está intentando entrar…',
  'core.pz.log.ready': 'Mundo cargado. El servidor ya acepta jugadores.',
  'core.pz.log.adminCreated': 'Creada la cuenta de administrador {name}.',
  'core.pz.log.playing': '{player} ya está jugando.',
  'core.pz.log.modMissing':
    'No se encuentra el mod {mod}: el servidor va a seguir sin él. Míralo en Configuración → Mods.',
  'core.pz.log.modLoaded': 'Mod cargado: {mod}.',
  'core.pz.log.saving': 'Guardando la partida…',
  'core.pz.log.stopping': 'Parando el servidor…',
  'core.pz.log.upnpSearching':
    'Buscando un router que abra los puertos solo. La app lo deja apagado, así que esto no debería tardar.',
  'core.pz.log.upnpNone':
    'Tu router no abre puertos solo. Si quieres que entre gente de fuera, mira Configuración → Conexión.',
  'core.pz.diag.portTitle': 'El puerto ya está ocupado',
  'core.pz.diag.portDetail':
    'Otro programa está usando el puerto del servidor. Cambia el puerto en Configuración → Conexión o cierra lo que lo esté usando.',
  'core.pz.diag.memoryTitle': 'Se ha quedado sin memoria',
  'core.pz.diag.memoryDetail':
    'Zomboid pide bastante, y la Build 42 más que la anterior. Súbele la memoria en Configuración → Ajustes, o cierra algo para dejarle sitio.',
  'core.pz.diag.filesTitle': 'Falta algo del juego',
  'core.pz.diag.filesDetail':
    'Al servidor le faltan ficheros. Reinstálalo desde Configuración → Servidor: comprueba lo que hay sin volver a descargarlo todo.',
  'core.pz.diag.cleanTitle': 'El servidor se ha cerrado',
  'core.pz.diag.cleanDetail': 'Se cerró con normalidad, guardando la partida.',
  'core.pz.diag.unknownTitle': 'El servidor se cerró inesperadamente',
  'core.pz.diag.unknownDetail':
    'Código de salida {code}. Mira las últimas líneas de la consola para ver qué pasó.',
  'core.pz.mods.downloading': 'Descargando el mod del taller de Steam',
  'core.pz.mods.noModInside':
    'Lo que se ha descargado no lleva ningún mod dentro. Puede que sea un objeto del taller que no es un mod (un mapa de imágenes, una traducción suelta) o que su autor lo haya subido mal.',
  'core.pz.mods.placing': 'Colocando el mod en el servidor',
  'core.pz.mods.emptyItem': 'El objeto del taller venía vacío.',
  'core.pz.mods.notDownloaded': 'Todavía no está descargado.',
  'core.pz.mods.wrongVersion': 'No sirve para esta versión del juego: está hecho para la {versions}.',
  'core.pz.mods.noVersionFolder':
    'No trae carpeta de versión, así que el servidor no lo encuentra. Está hecho al estilo antiguo.',
  'core.pz.mods.missingDeps': 'Necesita otros mods que no están: {mods}.',
  'core.pz.onlyZomboid': 'Esta operación solo existe para servidores de Project Zomboid.',
  'core.pz.ini.notWritten':
    'El servidor todavía no ha escrito su configuración. Arráncalo una vez y vuelve aquí.',
  'core.pz.ini.rconPassword': 'es la contraseña de la consola remota, que gestiona la app',
  'core.pz.ini.managed': 'lo lleva la app y lo reescribe en cada arranque',
  'core.pz.ini.managedKey':
    '{key} lo lleva la app: cámbialo en Configuración, no aquí, o se perderá en el siguiente arranque.',
  'core.pz.ini.notAccepted': 'El servidor no ha aceptado {key}: {answer}',
  'core.pz.sandbox.notWritten':
    'El servidor todavía no ha escrito las reglas de la partida. Arráncalo una vez y vuelve aquí.',
  'core.pz.sandbox.version': 'es la versión del formato, la pone el juego',
  'core.pz.notConnected': '{player} no está conectado.',
  'core.pz.account.needBoth': 'Hacen falta el nombre de usuario y su contraseña.',
  'core.pz.account.nameSpaces': 'El nombre de usuario no puede llevar espacios.',
  'core.pz.account.passwordChars': 'La contraseña no puede llevar espacios ni comillas.',
  'core.pz.account.exists': 'Ya hay una cuenta {name}.',
  'core.pz.account.passwordEmpty': 'La contraseña no puede quedar vacía.',
  'core.pz.mods.badLink':
    'Eso no es un mod del taller. Pega su enlace (el de la barra del navegador) o su número.',
  'core.pz.mods.already': 'Ese mod ya está en este servidor.',
  'core.pz.mods.otherGame': 'Ese objeto del taller es de otro juego, no de Project Zomboid.',
  'core.pz.mods.notHere': 'Ese mod no está en este servidor.',
  'core.pz.needRunning':
    'Hay que tener el servidor arrancado: en Zomboid las cuentas viven en la base de datos del propio servidor y solo él puede tocarlas.',
  'core.pz.whoMissing': 'Hay que decir a quién.',
  'core.pz.order.ban':
    'El servidor no ha entendido la orden de vetar, así que no ha hecho nada. Contestó: {answer}',
  'core.pz.order.setRole':
    'El servidor no ha entendido la orden de cambiar el nivel de acceso, así que no ha hecho nada. Contestó: {answer}',
  'core.pz.order.kick':
    'El servidor no ha entendido la orden de expulsar, así que no ha hecho nada. Contestó: {answer}',
  'core.pz.order.addAccount':
    'El servidor no ha entendido la orden de crear la cuenta, así que no ha hecho nada. Contestó: {answer}',
  'core.pz.order.setPassword':
    'El servidor no ha entendido la orden de cambiar la contraseña, así que no ha hecho nada. Contestó: {answer}',
  'core.pz.ini.noAnswer': 'sin respuesta',
  'core.pz.log.saved': 'Partida guardada.',
  'core.pz.notResponding': 'No responde.',
} as const satisfies Record<string, string | Plural>
