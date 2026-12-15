import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Valheim: arranque, registro, mundos, moderación y mods.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreValheim = {
  'core.vh.worldNameChars':
    'El nombre del mundo solo puede llevar letras, números, espacios, puntos y guiones.',
  'core.vh.passwordInName':
    'La contraseña no puede estar dentro del nombre del servidor: cualquiera que lo vea la sabría.',
  'core.vh.install.downloading': 'Descargando Valheim de Steam (unos 2 GB la primera vez)',
  'core.vh.missingExe': 'Falta el ejecutable del servidor. Reinstálalo desde Configuración → Servidor.',
  'core.vh.queryPortBusy':
    'El puerto {query}, que Valheim usa siempre para que le pregunten por el servidor, está ocupado. Es el siguiente al del juego ({port}) y no se puede cambiar por separado: elige otro puerto de juego en Configuración → Conexión.',
  'core.vh.gamePortClosed': 'El servidor no tiene abierto su puerto de juego.',
  'core.vh.notListed':
    'Steam no tiene registrado ningún servidor de Valheim en tu dirección. Si no has marcado «aparecer en la lista de Steam», es lo normal: esa comprobación solo funciona con los servidores publicados. La prueba de verdad es que entre alguien de otra red.',
  'core.vh.log.ready': 'Mundo cargado. El servidor ya acepta jugadores.',
  'core.vh.log.joinCode': 'Código para entrar con crossplay: {code}',
  'core.vh.log.joined': 'Alguien ha entrado (Steam {id})',
  'core.vh.log.left': 'Alguien se ha ido (Steam {id})',
  'core.vh.log.bepinex': 'Cargador de mods BepInEx {version} en marcha.',
  'core.vh.log.badDifficulty':
    'El juego no ha entendido la dificultad elegida ({value}). Se queda con la que tuviera el mundo.',
  'core.vh.log.vcredist':
    'A Windows le falta el componente Visual C++ de Microsoft, que Valheim necesita para el crossplay. Instálalo desde la web de Microsoft y vuelve a arrancar el servidor.',
  'core.vh.diag.vcredistTitle': 'Falta un componente de Windows',
  'core.vh.diag.vcredistDetail':
    'Valheim necesita Visual C++ Redistributable de Microsoft para el crossplay. Se descarga gratis de la web de Microsoft; después, vuelve a arrancar el servidor.',
  'core.vh.diag.portTitle': 'El puerto ya está ocupado',
  'core.vh.diag.portDetail':
    'Otro programa está usando el puerto del servidor, o el siguiente, que Valheim usa para las consultas. Cambia el puerto en Configuración → Conexión o cierra lo que lo esté usando.',
  'core.vh.diag.vcredistExit':
    'Valheim necesita Visual C++ Redistributable de Microsoft para el crossplay, y no está instalado. Se descarga gratis de la web de Microsoft. Mientras tanto, puedes desactivar el crossplay en Configuración → Ajustes.',
  'core.vh.diag.memoryTitle': 'El equipo se ha quedado sin memoria',
  'core.vh.diag.memoryDetail':
    'Valheim pide poco, pero si tienes otros servidores o el propio juego abiertos puede no quedar sitio. Cierra algo y vuelve a arrancarlo.',
  'core.vh.diag.crashedTitle': 'El servidor ha fallado',
  'core.vh.diag.crashedDetail':
    'El juego se ha cerrado por un error interno. Si se repite, reinstálalo desde Configuración → Servidor: comprueba los ficheros sin volver a descargarlo todo.',
  'core.vh.diag.unknownTitle': 'El servidor se cerró inesperadamente',
  'core.vh.diag.unknownDetail':
    'Código de salida {code}. Mira las últimas líneas de la consola para ver qué pasó.',
  'core.vh.log.saved': 'Mundo guardado.',
  'core.vh.ts.unreachable': 'No se ha podido consultar Thunderstore: {message}',
  'core.vh.ts.clientOnly':
    'Su autor lo ha marcado como mod de cliente: en el servidor no hace nada, se lo instala cada jugador en su juego.',
  'core.vh.ts.badId': '{id} no tiene la forma «Autor-Mod» que usa Thunderstore.',
  'core.vh.ts.notPackage':
    'Lo que se ha descargado de {mod} no parece un paquete de Thunderstore: no trae su manifest.json. No se ha tocado nada del servidor.',
  'core.vh.ts.pathTooLong':
    'La carpeta de este servidor está demasiado metida en el disco para poder llevar mods: la ruta se va a {length} caracteres y Windows solo admite {max}. BepInEx no llegaría a cargar y el servidor arrancaría sin ningún mod. Mueve la carpeta de datos de la app a un sitio más corto (Configuración de la app → Carpeta de datos) y vuelve a intentarlo.',
  'core.vh.ts.preloaderFailed':
    'BepInEx no ha llegado a arrancar, así que el servidor funcionó sin ningún mod. Casi siempre es porque la carpeta del servidor está demasiado metida en el disco y las rutas se pasan de los 260 caracteres que admite Windows.',
  'core.vh.onlyValheim': 'Esta operación solo existe para servidores de Valheim.',
  'core.vh.world.exists': 'Ya hay un mundo que se llama {name}.',
  'core.vh.world.missing': 'No existe el mundo {name}.',
  'core.vh.world.deleteActive': 'No se puede borrar el mundo en el que estáis jugando. Cambia antes a otro.',
  'core.vh.mod.badId':
    'Eso no parece un identificador. Valheim va por el ID de Steam (17 dígitos), no por el nombre del personaje: aparece en la consola cuando esa persona entra.',
  'core.vh.mods.already': 'Ese mod ya está en este servidor.',
  'core.vh.mods.installingLoader': 'Instalando BepInEx, el cargador de mods',
  'core.vh.mods.notHere': 'Ese mod no está en este servidor.',
  'core.vh.mods.removeModsFirst': 'Quita antes los mods: sin BepInEx no se cargaría ninguno.',
  'core.vh.mods.notOnDisk': 'No está en la carpeta del servidor.',
} as const satisfies Record<string, string | Plural>
