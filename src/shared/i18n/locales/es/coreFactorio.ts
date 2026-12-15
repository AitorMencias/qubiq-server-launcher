import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Factorio: copiar el juego, arranque, RCON, moderación y mods.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreFactorio = {
  'core.fa.trim.removing': 'Quitando lo que un servidor no dibuja ({size} MB)',
  'core.fa.map.generating': 'Generando el mapa',
  'core.fa.map.failed': 'Factorio no ha llegado a crear el mapa. Mira el registro del servidor.',
  'core.fa.log.ready': 'Servidor listo: ya se puede entrar.',
  'core.fa.log.saving': 'Guardando la partida…',
  'core.fa.log.badPassword': '{user} ha intentado entrar sin la contraseña correcta.',
  'core.fa.log.authFailed': '{user} no ha pasado la comprobación de cuenta de Factorio.',
  'core.fa.log.refused': 'Se ha rechazado la conexión de {user} ({reason}).',
  'core.fa.log.stopping': 'Parando el servidor…',
  'core.fa.diag.portTitle': 'El puerto ya está ocupado',
  'core.fa.diag.portDetail':
    'Otro programa está usando el puerto del servidor. Cambia el puerto en Configuración → Conexión o cierra lo que lo esté usando.',
  'core.fa.diag.versionTitle': 'La partida no casa con la versión instalada',
  'core.fa.diag.versionDetail':
    'Una partida guardada con una versión más nueva no se puede abrir con una más vieja. Vuelve a la versión que tenías desde Configuración → Versión.',
  'core.fa.diag.lockTitle': 'Ya hay otro Factorio con esta carpeta',
  'core.fa.diag.lockDetail': 'Cierra el servidor que esté en marcha y vuelve a arrancarlo.',
  'core.fa.diag.missingTitle': 'Falta el juego de este servidor',
  'core.fa.diag.missingDetail':
    'No está el Factorio que usa este servidor. Vuelve a instalarlo desde Configuración → Servidor.',
  'core.fa.diag.cleanTitle': 'El servidor se ha cerrado',
  'core.fa.diag.cleanDetail': 'Se cerró con normalidad, guardando la partida.',
  'core.fa.diag.unknownTitle': 'El servidor se ha cerrado de forma inesperada',
  'core.fa.diag.unknownDetail':
    'Terminó con el código {code}. Las últimas líneas de la consola suelen decir por qué.',
  'core.fa.passwordShort': 'La contraseña tiene que tener al menos {min} caracteres.',
  'core.fa.needSpaceAge': 'Hay que decir si el servidor lleva Space Age antes de crear el mapa.',
  'core.fa.needFolder': 'Hay que decir de qué carpeta copiar Factorio.',
  'core.fa.needAccount': 'Hay que decir con qué cuenta de Steam descargar Factorio.',
  'core.fa.unknownFolder': 'No se sabe de qué carpeta copiar Factorio.',
  'core.fa.install.copying': 'Copiando Factorio de la instalación que ya tienes',
  'core.fa.install.downloading': 'Descargando Factorio de Steam (unos 5 GB)',
  'core.fa.install.preparing': 'Preparando el servidor',
  'core.fa.noSpaceAge':
    'Esta cuenta de Steam no tiene Space Age, así que el servidor no puede usarlo. Crea el servidor sin Space Age.',
  'core.fa.install.trimming': 'Quitando lo que un servidor no necesita',
  'core.fa.rconSilent': 'El servidor está en marcha, pero no contesta a la consola.',
  'core.fa.notResponding': 'No responde.',
  'core.fa.log.saved': 'Partida guardada.',
  'core.fa.mods.noRelease': 'El mod {mod} no tiene ninguna versión publicada.',
  'core.fa.mods.baseIsGame': 'El mod base es el propio juego: no se puede quitar.',
  'core.fa.login.badCredentials': 'factorio.com no acepta ese usuario y esa contraseña.',
  'core.fa.login.error': 'factorio.com contestó con un error ({status}).',
  'core.fa.login.noToken': 'factorio.com no ha devuelto un token.',
  'core.fa.onlyFactorio': 'Esta operación solo existe para servidores de Factorio.',
  'core.fa.autosave.missing': 'No existe el autoguardado {name}.',
  'core.fa.save.inUse': 'Esa es la partida que juega el servidor: no se puede borrar.',
  'core.fa.mod.whoMissing': 'Hay que decir a quién.',
  'core.fa.mod.notConnected': '{player} no está conectado.',
  'core.fa.library.notFactorio':
    'En esa carpeta no está Factorio. Tiene que ser la que contiene «bin» y «data» (por ejemplo, ...\\steamapps\\common\\Factorio, de la app {appId}).',
  'core.fa.defaultDescription': 'Servidor de {name}',
  'core.fa.trim.saved': 'Ahorrados {size} MB',
} as const satisfies Record<string, string | Plural>
