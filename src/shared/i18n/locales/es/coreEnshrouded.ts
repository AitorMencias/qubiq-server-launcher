import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Enshrouded: arranque, registro, ajustes, roles, mundos y mods.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreEnshrouded = {
  'core.en.pickMod.title': 'Fichero del mod que quieres instalar',
  'core.en.pickMod.button': 'Instalar este',
  'core.en.pickMod.filter': 'Mod de Enshrouded (.dll, .zip)',
  'core.en.worldNameChars':
    'El nombre del mundo solo puede llevar letras, números, espacios, puntos y guiones.',
  'core.en.install.downloading': 'Descargando Enshrouded de Steam (unos 8,8 GB la primera vez)',
  'core.en.missingExe': 'Falta el ejecutable del servidor. Reinstálalo desde Configuración → Servidor.',
  'core.en.portOpenSilent':
    'El servidor tiene su puerto abierto pero todavía no contesta. Suele ser que aún está cargando el mundo.',
  'core.en.notListed':
    'Steam no tiene registrado ningún servidor de Enshrouded en tu dirección. Si acabas de arrancarlo, dale un minuto: el alta la hace el servidor hacia fuera y tarda un poco. La prueba de verdad es que entre alguien de otra red.',
  'core.en.log.ready': 'Mundo cargado. El servidor ya acepta jugadores.',
  'core.en.log.difficulty': 'Dificultad en uso: {preset}.',
  'core.en.log.saving': 'Guardando el mundo…',
  'core.en.log.stopping': 'Cerrando el servidor y guardando el mundo…',
  'core.en.log.joined': 'Alguien ha entrado en el servidor.',
  'core.en.log.left': 'Alguien ha salido del servidor.',
  'core.en.log.versionMismatch':
    'Alguien ha intentado entrar con una versión del juego distinta a la del servidor. Tiene que actualizar Enshrouded en Steam, o hay que actualizar el servidor.',
  'core.en.log.full': 'El servidor está lleno: alguien ha intentado entrar y no cabía.',
  'core.en.log.steamLost':
    'El servidor ha perdido la conexión con Steam. Mientras no vuelva, nadie de fuera lo encontrará en la lista del juego.',
  'core.en.log.modFound': 'Mod encontrado: {mod}',
  'core.en.log.modLoading': 'Cargando el mod {mod}…',
  'core.en.log.modActive': 'Mod {mod} en marcha.',
  'core.en.log.modMismatch':
    'El mod {mod} no encaja con esta versión de Enshrouded y parte de lo que hace no va a funcionar. Busca si su autor ha publicado una versión nueva.',
  'core.en.log.loader': 'Cargador de mods Shroudtopia en marcha.',
  'core.en.diag.earlyStopTitle': 'Se paró mientras arrancaba',
  'core.en.diag.earlyStopDetail':
    'La orden de cierre llegó antes de que el servidor terminara de cargar el mundo, así que no le dio tiempo a guardar. Si acababas de arrancarlo no se pierde nada; si llevaba rato jugándose, restaura la última copia de seguridad.',
  'core.en.diag.portTitle': 'El puerto ya está ocupado',
  'core.en.diag.portDetail':
    'Otro programa está usando el puerto del servidor. Cambia el puerto en Configuración → Conexión o cierra lo que lo esté usando.',
  'core.en.diag.vcredistTitle': 'Falta un componente de Windows',
  'core.en.diag.vcredistDetail':
    'Enshrouded necesita Visual C++ Redistributable de Microsoft, y no está instalado. Se descarga gratis de la web de Microsoft; después, vuelve a arrancar el servidor.',
  'core.en.diag.memoryTitle': 'El equipo se ha quedado sin memoria',
  'core.en.diag.memoryDetail':
    'Enshrouded pide bastante: 6 GB libres como mínimo y 12 para ir cómodo. Cierra lo que puedas —incluidos otros servidores— y vuelve a arrancarlo.',
  'core.en.diag.steamTitle': 'No ha podido conectar con Steam',
  'core.en.diag.steamDetail':
    'El servidor de Enshrouded necesita hablar con Steam para dejarse encontrar. Comprueba la conexión a internet y que el cortafuegos no lo esté bloqueando.',
  'core.en.diag.unknownTitle': 'El servidor se cerró inesperadamente',
  'core.en.diag.unknownDetail':
    'Código de salida {code}. Mira las últimas líneas de la consola para ver qué pasó.',
  'core.en.log.saved': 'Mundo guardado.',
  'core.en.loader.noAsset':
    'La última publicación de Shroudtopia no trae el paquete con los ficheros. Inténtalo más tarde.',
  'core.en.loader.unzipping': 'Descomprimiendo el cargador',
  'core.en.loader.badPackage':
    'El paquete de Shroudtopia no trae el cargador donde se esperaba. No se ha tocado nada del servidor.',
  'core.en.mod.badFile':
    'Un mod de Enshrouded es un fichero .dll, o un .zip que lo lleve dentro. Eso no es ninguna de las dos cosas.',
  'core.en.mod.noDll':
    'Ese paquete no trae ningún .dll, que es lo que carga Shroudtopia. Comprueba que es un mod de servidor y no de otra cosa.',
  'core.en.mod.noVersion': 'sin versión',
  'core.en.onlyEnshrouded': 'Esta operación solo existe para servidores de Enshrouded.',
  'core.en.mod.missingOnDisk': 'No está en la carpeta del servidor. ¿Se ha borrado a mano?',
  'core.en.mod.manual': 'puesto a mano',
  'core.en.mod.manualHelp':
    'Lo has puesto tú en la carpeta, no desde aquí. El servidor lo cargará igual, pero la app no puede apagarlo ni quitarlo.',
  'core.en.world.exists': 'Ya hay un mundo que se llama {name}.',
  'core.en.world.missing': 'No existe el mundo {name}.',
  'core.en.world.deleteActive': 'No se puede borrar el mundo en el que estáis jugando. Cambia antes a otro.',
  'core.en.mods.removeModsFirst': 'Quita antes los mods: sin Shroudtopia no se cargaría ninguno.',
  'core.en.mods.installingLoader': 'Instalando Shroudtopia, el cargador de mods',
  'core.en.mods.checking': 'Comprobando el paquete',
  'core.en.mods.exists': 'Ya hay un mod instalado que se llama {mod}.',
  'core.en.mods.notHere': 'Ese mod no está en este servidor.',
} as const satisfies Record<string, string | Plural>
