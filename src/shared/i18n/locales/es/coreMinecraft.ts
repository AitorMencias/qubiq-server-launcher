import type { Plural } from '../../types'

/**
 * Mensajes del núcleo de Minecraft: versiones, Java, instalación, mundos, plugins y mods, y su registro.
 *
 * Los dice el proceso principal en el idioma de la app (`t()` en el núcleo):
 * errores, progreso, diagnósticos y lo que la app escribe en la consola.
 */
export const coreMinecraft = {
  'core.mc.pickImport.title': 'Carpeta del servidor que quieres traer',
  'core.mc.pickImport.button': 'Elegir esta carpeta',
  'core.mc.pickStart.title': 'Archivo con el que arranca el servidor',
  'core.mc.pickStart.button': 'Arrancar con este',
  'core.mc.pickStart.filter': 'Archivo de inicio (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'El servidor ya está en QubiQ, pero no se pudo borrar todo lo de {path}. Ya no hace falta: bórralo cuando quieras.',
  'core.mc.custom.noVersionChange':
    'Un servidor a medida no cambia de versión desde la app: lo que hay en su carpeta lo decide su modpack o su instalador.',
  'core.mc.version.noServer': '{type} no publica servidor para la versión {version}.',
  'core.mc.import.incomplete':
    'Este servidor no se terminó de traer, y su carpeta sigue donde estaba. Bórralo y vuelve a añadirlo (en modo avanzado también se puede reintentar con «Reinstalar servidor»).',
  'core.mc.props.unknown': 'Ajuste desconocido al crear el servidor: {key}',
  'core.mc.props.invalid': 'Valor no válido para {name}: {value}',
  'core.mc.content.unsupported': 'Este tipo de servidor no admite plugins ni mods.',
  'core.mc.content.worldConfig': 'Ajustes de este mundo ({world})',
  'core.mc.content.defaultConfigs': 'Plantilla que copian los mundos nuevos',
  'core.mc.content.tooBigNote': 'Demasiado grande para editarlo aquí',
  'core.mc.content.badPath': 'Ruta de configuración no válida.',
  'core.mc.content.notContent': 'Ese fichero no es de un plugin ni de un mod.',
  'core.mc.content.notEditable': 'Este formato no se puede editar desde la aplicación.',
  'core.mc.content.tooBig': 'El fichero es demasiado grande para editarlo aquí.',
  'core.mc.content.notUtf8Reason': 'el fichero no está en UTF-8',
  'core.mc.content.notUtf8':
    'El fichero no está guardado en UTF-8 y podría estropearse al escribirlo. Ábrelo con un editor de texto.',
  'core.mc.content.changed':
    'El fichero ha cambiado desde que lo abriste: puede que lo haya reescrito el propio plugin o que lo hayas editado a mano. Vuelve a abrirlo para ver lo que tiene ahora.',
  'core.mc.content.notUtf8Short': 'El fichero no está guardado en UTF-8: ábrelo con un editor de texto.',
  'core.mc.content.roundTrip':
    'No se ha guardado: el resultado no se leía igual que el original. Cuéntanoslo, por favor.',
  'core.mc.content.badFileName': 'Nombre de fichero no válido.',
  'core.mc.official.missing':
    'La app no trae {plugin}. Si es una instalación, vuelve a instalarla; en desarrollo, lo baja «npm run plugins».',
  'core.mc.official.unknown': 'No existe el plugin oficial {id}.',
  'core.mc.official.incompatible': '{plugin} no es compatible con este tipo de servidor.',
  'core.mc.official.unsupported': 'Este tipo de servidor no admite plugins.',
  'core.mc.official.noConfig': 'Todavía no hay configuración de {plugin}. Instálalo primero.',
  'core.mc.official.partialSave':
    'No se pudo guardar: {labels}. Tu {file} no tiene esas opciones y la plantilla de la aplicación tampoco, así que puede que el plugin haya cambiado de formato. El resto sí se ha guardado.',
  'core.mc.start.outside': 'El archivo de inicio tiene que estar dentro de la carpeta del servidor.',
  'core.mc.start.badType': 'El archivo de inicio tiene que ser un .bat, un .cmd o un .jar.',
  'core.mc.start.generated':
    '{file} lo hace QubiQ en cada arranque a partir del original. Elige el original.',
  'core.mc.start.missing': 'No existe el archivo de inicio {file}.',
  'core.mc.folder.notAbsolute': 'La ruta de la carpeta no es completa.',
  'core.mc.folder.missing': 'Esa carpeta no existe.',
  'core.mc.folder.link': 'Esa carpeta es un acceso directo a otra. Elige la carpeta de verdad.',
  'core.mc.folder.notFolder': 'Eso no es una carpeta.',
  'core.mc.folder.drive': 'No se puede traer un disco entero. Elige la carpeta del servidor.',
  'core.mc.folder.isQubiq': 'Esa carpeta ya es de QubiQ.',
  'core.mc.folder.containsQubiq':
    'Esa carpeta contiene los datos de QubiQ. Elige la carpeta del servidor, no una que la contenga.',
  'core.mc.folder.personal':
    'Es una carpeta personal o del sistema (Escritorio, Documentos, Descargas...). Elige la carpeta del servidor, no la que lo contiene: se va a mover entera.',
  'core.mc.folder.notMinecraft':
    'No parece un servidor de Minecraft: no tiene server.properties, eula.txt ni nada que lo arranque. Elige la carpeta donde está el run.bat (o el .jar) del servidor.',
  'core.mc.folder.noStart': 'No hay ningún .bat, .cmd ni .jar en la carpeta con el que arrancarlo.',
  'core.mc.start.notFound':
    'No se encuentra el archivo de inicio {file}. Elige otro en Ajustes → Archivo de inicio.',
  'core.mc.move.link':
    'La carpeta tiene un enlace a otro sitio ({path}) y no se puede copiar entre discos sin arrastrar lo que hay al otro lado. Quítalo o mueve la carpeta del servidor al mismo disco que QubiQ.',
  'core.mc.move.busy':
    'No se puede mover {folder}: hay algo usándola. Cierra el servidor si lo tienes abierto fuera de QubiQ, y cualquier programa o ventana de consola que tenga algo de dentro abierto, y vuelve a intentarlo. La carpeta sigue donde estaba, sin cambios.',
  'core.mc.move.targetNotEmpty':
    'La carpeta del servidor en QubiQ ya tiene cosas dentro, así que no se trae nada encima. Borra este servidor y vuelve a añadirlo.',
  'core.mc.move.prepareFailed':
    'No se puede preparar la carpeta del servidor en QubiQ ({code}). Vuelve a intentarlo en un momento. Tu carpeta sigue donde estaba, sin cambios.',
  'core.mc.move.moving': 'Moviendo la carpeta del servidor',
  'core.mc.move.gone': 'La carpeta {folder} ya no existe.',
  'core.mc.move.copying': 'Copiando desde el otro disco: {copied} de {total} MB',
  'core.mc.move.mismatch':
    'La copia no ha salido igual que la original (faltan ficheros o no ocupan lo mismo). No se ha borrado nada: la carpeta sigue donde estaba.',
  'core.mc.move.removingOriginal': 'Copia completa. Borrando la carpeta original',
  'core.mc.installer.runFailed': 'No se pudo ejecutar el instalador de {name}: {message}',
  'core.mc.installer.exitCode': 'El instalador de {name} terminó con código {code}.\nÚltimas líneas:\n{tail}',
  'core.mc.installer.noOutput':
    'El instalador de {name} terminó pero no generó ni argfile ni jar ejecutable. Suele deberse a que el antivirus bloqueó la escritura o a que la descarga de librerías se cortó. Revisa launcher.log e inténtalo de nuevo.',
  'core.mc.forge.finding': 'Buscando la versión de Forge recomendada',
  'core.mc.forge.downloading': 'Descargando el instalador de Forge',
  'core.mc.forge.installing': 'Instalando Forge (esto puede tardar unos minutos)',
  'core.mc.forge.noLaunch':
    'No se encuentra cómo arrancar este servidor de Forge. Puede que la instalación quedara a medias: prueba a reinstalar la instancia.',
  'core.mc.install.noInstaller': 'No hay instalador para la distribución {distribution}.',
  'core.mc.neoforge.finding': 'Buscando la última versión de NeoForge',
  'core.mc.neoforge.downloading': 'Descargando el instalador de NeoForge',
  'core.mc.neoforge.installing': 'Instalando NeoForge (esto puede tardar unos minutos)',
  'core.mc.neoforge.noLaunch':
    'No se encuentra cómo arrancar este servidor de NeoForge. Puede que la instalación quedara a medias: prueba a reinstalar la instancia.',
  'core.mc.vanilla.catalog': 'Consultando el catálogo de Mojang',
  'core.mc.download.server': 'Descargando el servidor',
  'core.mc.paper.findingAny': 'Buscando el último build de Paper, incluidos los de pruebas',
  'core.mc.paper.findingStable': 'Buscando el último build estable de Paper',
  'core.mc.fabric.meta': 'Consultando el meta de Fabric',
  'core.mc.fabric.ready': 'Fabric listo. El primer arranque necesitará conexión.',
  'core.mc.fabric.missingJar':
    'Falta fabric-server-launch.jar. La instalación quedó incompleta: reinstala la instancia.',
  'core.mc.java.noExe':
    'Se descargó Java {major} pero no se encontró java.exe dentro del paquete. Revisa que el antivirus no haya bloqueado la extracción.',
  'core.mc.java.unzipFailed': 'No se pudo descomprimir {file}: {message}',
  'core.mc.diag.portTitle': 'Ese puerto ya está ocupado',
  'core.mc.diag.portDetail':
    'Otro programa (o quizá otro servidor tuyo ya arrancado) está usando el puerto. Puedes cambiarlo y volver a intentarlo.',
  'core.mc.diag.javaTitle': 'Esta versión necesita un Java más nuevo',
  'core.mc.diag.javaDetail':
    'El servidor se compiló con una versión de Java superior a la que se está usando. Podemos descargar la correcta automáticamente.',
  'core.mc.diag.memoryTitle': 'El servidor se quedó sin memoria',
  'core.mc.diag.memoryDetail':
    'Con la RAM asignada actualmente no le llega. Subirla suele resolverlo, siempre que tu equipo tenga margen.',
  'core.mc.diag.eulaTitle': 'Falta aceptar el EULA de Minecraft',
  'core.mc.diag.eulaDetail':
    'Mojang exige aceptar sus condiciones antes de ejecutar un servidor. Solo hay que confirmarlo una vez por servidor.',
  'core.mc.diag.portDetailShort': 'Otro programa está usando el mismo puerto.',
  'core.mc.diag.crashTitle': 'El servidor se cerró inesperadamente',
  'core.mc.diag.exitTail': 'Código de salida {code}. Últimas líneas del registro:\n{tail}',
  'core.mc.diag.exitEmpty': 'Código de salida {code}. No hubo mensajes en el registro.',
  'core.mc.ping.timeout': 'El servidor no respondió a tiempo.',
  'core.mc.ping.closed': 'El servidor cerró la conexión sin responder.',
  'core.mc.ping.unexpected': 'Respuesta inesperada del servidor.',
  'core.mc.ping.incomplete': 'Respuesta incompleta del servidor.',
  'core.mc.ping.unreadable': 'El servidor devolvió una respuesta ilegible.',
  'core.mc.check.status': 'El servicio de comprobación respondió {status}.',
  'core.mc.check.unreachable': 'No se pudo contactar con el servicio.',
  'core.mc.onlyMinecraft': 'Esta operación solo existe para servidores de Minecraft.',
  'core.mc.custom.onlyCustomStart': 'Solo los servidores a medida eligen su archivo de inicio.',
  'core.mc.versions.none': 'No hay ninguna versión disponible para {distribution}.',
  'core.mc.fabric.noLoader': 'Fabric no devolvió ninguna versión de loader.',
  'core.mc.fabric.noInstaller': 'Fabric no devolvió ninguna versión de instalador.',
  'core.mc.forge.noVersion': 'Forge no publica ninguna versión para Minecraft {version}.',
  'core.mc.mojang.unknown': 'La versión {version} no existe en el catálogo de Mojang.',
  'core.mc.mojang.noServer':
    'La versión {version} no publica servidor descargable. Las versiones muy antiguas no traen server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge no publica ninguna versión para Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'NeoForge solo tiene versiones en pruebas para Minecraft {version} (la última es {latest}). Elige otra versión o acepta la versión en pruebas al crear el servidor.',
  'core.mc.paper.experimental':
    'El último build de Paper para {version} es experimental ({channel}). Elige otra versión o marca la casilla de versión en pruebas al crear el servidor.',
  'core.mc.paper.noDownload': 'Paper no publica descarga de servidor para {version}.',
  'core.mc.world.nameEmpty': 'Ponle un nombre al mundo.',
  'core.mc.world.nameTooLong': 'El nombre es demasiado largo (máximo 40 caracteres).',
  'core.mc.world.nameChars': 'El nombre no puede contener < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'El nombre contiene caracteres no válidos.',
  'core.mc.world.nameTrailing': 'El nombre no puede acabar en punto ni en espacio.',
  'core.mc.world.nameSuffix': 'Ese sufijo está reservado para las dimensiones. Elige otro nombre.',
  'core.mc.world.nameReserved': 'Ese nombre lo usa el servidor para otra cosa. Elige otro.',
  'core.mc.world.nameWindows': 'Windows reserva ese nombre. Elige otro.',
  'core.mc.world.exists': 'Ya existe un mundo llamado {name}.',
  'core.mc.world.missing': 'El mundo {name} no existe o está incompleto.',
  'core.mc.world.activeDelete':
    'No se puede borrar el mundo activo. Activa otro primero y vuelve a intentarlo.',
  'core.mc.world.gone': 'El mundo {name} ya no existe.',
  'core.mc.java.checking': 'Comprobando Java {major}',
  'core.mc.java.downloading': 'Descargando Java {major}',
  'core.mc.java.installing': 'Instalando Java {major}',
} as const satisfies Record<string, string | Plural>
