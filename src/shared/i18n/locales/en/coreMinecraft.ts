import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Server folder you want to bring in',
  'core.mc.pickImport.button': 'Choose this folder',
  'core.mc.pickStart.title': 'File the server starts with',
  'core.mc.pickStart.button': 'Start with this one',
  'core.mc.pickStart.filter': 'Startup file (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'The server is now in QubiQ, but not everything in {path} could be deleted. It’s no longer needed: delete it whenever you like.',
  'core.mc.custom.noVersionChange':
    'A custom server doesn’t change versions from the app: what’s in its folder is decided by its modpack or its installer.',
  'core.mc.version.noServer': '{type} doesn’t publish a server for version {version}.',
  'core.mc.import.incomplete':
    'This server wasn’t fully brought in, and its folder is still where it was. Delete it and add it again (in advanced mode you can also retry with “Reinstall server”).',
  'core.mc.props.unknown': 'Unknown setting when creating the server: {key}',
  'core.mc.props.invalid': 'Invalid value for {name}: {value}',
  'core.mc.content.unsupported': 'This type of server doesn’t support plugins or mods.',
  'core.mc.content.worldConfig': 'Settings for this world ({world})',
  'core.mc.content.defaultConfigs': 'Template copied by new worlds',
  'core.mc.content.tooBigNote': 'Too large to edit here',
  'core.mc.content.badPath': 'Invalid configuration path.',
  'core.mc.content.notContent': 'That file doesn’t belong to a plugin or a mod.',
  'core.mc.content.notEditable': 'This format can’t be edited from the app.',
  'core.mc.content.tooBig': 'The file is too large to edit here.',
  'core.mc.content.notUtf8Reason': 'the file isn’t in UTF-8',
  'core.mc.content.notUtf8':
    'The file isn’t saved in UTF-8 and could get damaged when written. Open it with a text editor.',
  'core.mc.content.changed':
    'The file has changed since you opened it: the plugin itself may have rewritten it, or you may have edited it by hand. Open it again to see what it has now.',
  'core.mc.content.notUtf8Short': 'The file isn’t saved in UTF-8: open it with a text editor.',
  'core.mc.content.roundTrip':
    'Not saved: the result didn’t read the same as the original. Please let us know.',
  'core.mc.content.badFileName': 'Invalid file name.',
  'core.mc.official.missing':
    'The app doesn’t include {plugin}. If this is an installation, reinstall it; in development, “npm run plugins” downloads it.',
  'core.mc.official.unknown': 'The official plugin {id} doesn’t exist.',
  'core.mc.official.incompatible': '{plugin} isn’t compatible with this type of server.',
  'core.mc.official.unsupported': 'This type of server doesn’t support plugins.',
  'core.mc.official.noConfig': 'There’s no {plugin} configuration yet. Install it first.',
  'core.mc.official.partialSave':
    'Couldn’t save: {labels}. Your {file} doesn’t have those options and neither does the app’s template, so the plugin may have changed format. Everything else was saved.',
  'core.mc.start.outside': 'The startup file has to be inside the server folder.',
  'core.mc.start.badType': 'The startup file has to be a .bat, a .cmd or a .jar.',
  'core.mc.start.generated': '{file} is made by QubiQ on every start from the original. Choose the original.',
  'core.mc.start.missing': 'The startup file {file} doesn’t exist.',
  'core.mc.folder.notAbsolute': 'The folder path isn’t complete.',
  'core.mc.folder.missing': 'That folder doesn’t exist.',
  'core.mc.folder.link': 'That folder is a shortcut to another one. Choose the real folder.',
  'core.mc.folder.notFolder': 'That isn’t a folder.',
  'core.mc.folder.drive': 'A whole drive can’t be brought in. Choose the server folder.',
  'core.mc.folder.isQubiq': 'That folder already belongs to QubiQ.',
  'core.mc.folder.containsQubiq':
    'That folder contains QubiQ’s data. Choose the server folder, not one that contains it.',
  'core.mc.folder.personal':
    'It’s a personal or system folder (Desktop, Documents, Downloads...). Choose the server folder, not the one containing it: it will be moved as a whole.',
  'core.mc.folder.notMinecraft':
    'It doesn’t look like a Minecraft server: it has no server.properties, eula.txt or anything to start it. Choose the folder where the server’s run.bat (or .jar) is.',
  'core.mc.folder.noStart': 'There’s no .bat, .cmd or .jar in the folder to start it with.',
  'core.mc.start.notFound':
    'The startup file {file} can’t be found. Choose another one in Settings → Startup file.',
  'core.mc.move.link':
    'The folder has a link to somewhere else ({path}) and can’t be copied between drives without dragging along what’s on the other side. Remove it or move the server folder to the same drive as QubiQ.',
  'core.mc.move.busy':
    '{folder} can’t be moved: something is using it. Close the server if you have it open outside QubiQ, and any program or console window that has something inside it open, and try again. The folder is still where it was, unchanged.',
  'core.mc.move.targetNotEmpty':
    'The server folder in QubiQ already has things in it, so nothing is brought in on top. Delete this server and add it again.',
  'core.mc.move.prepareFailed':
    'The server folder in QubiQ can’t be prepared ({code}). Try again in a moment. Your folder is still where it was, unchanged.',
  'core.mc.move.moving': 'Moving the server folder',
  'core.mc.move.gone': 'The folder {folder} no longer exists.',
  'core.mc.move.copying': 'Copying from the other drive: {copied} of {total} MB',
  'core.mc.move.mismatch':
    'The copy didn’t come out the same as the original (files are missing or their sizes differ). Nothing was deleted: the folder is still where it was.',
  'core.mc.move.removingOriginal': 'Copy complete. Deleting the original folder',
  'core.mc.installer.runFailed': 'The {name} installer couldn’t be run: {message}',
  'core.mc.installer.exitCode': 'The {name} installer ended with code {code}.\nLast lines:\n{tail}',
  'core.mc.installer.noOutput':
    'The {name} installer finished but produced neither an argfile nor an executable jar. This usually means the antivirus blocked writing or the library download was cut off. Check launcher.log and try again.',
  'core.mc.forge.finding': 'Looking for the recommended Forge version',
  'core.mc.forge.downloading': 'Downloading the Forge installer',
  'core.mc.forge.installing': 'Installing Forge (this can take a few minutes)',
  'core.mc.forge.noLaunch':
    'It isn’t clear how to start this Forge server. The installation may have been left half-done: try reinstalling the instance.',
  'core.mc.install.noInstaller': 'There’s no installer for the {distribution} distribution.',
  'core.mc.neoforge.finding': 'Looking for the latest NeoForge version',
  'core.mc.neoforge.downloading': 'Downloading the NeoForge installer',
  'core.mc.neoforge.installing': 'Installing NeoForge (this can take a few minutes)',
  'core.mc.neoforge.noLaunch':
    'It isn’t clear how to start this NeoForge server. The installation may have been left half-done: try reinstalling the instance.',
  'core.mc.vanilla.catalog': 'Checking Mojang’s catalogue',
  'core.mc.download.server': 'Downloading the server',
  'core.mc.paper.findingAny': 'Looking for the latest Paper build, including test builds',
  'core.mc.paper.findingStable': 'Looking for the latest stable Paper build',
  'core.mc.fabric.meta': 'Checking Fabric’s metadata',
  'core.mc.fabric.ready': 'Fabric ready. The first start will need a connection.',
  'core.mc.fabric.missingJar':
    'fabric-server-launch.jar is missing. The installation was left incomplete: reinstall the instance.',
  'core.mc.java.noExe':
    'Java {major} was downloaded but java.exe wasn’t found in the package. Check that the antivirus didn’t block the extraction.',
  'core.mc.java.unzipFailed': '{file} couldn’t be unzipped: {message}',
  'core.mc.diag.portTitle': 'That port is already in use',
  'core.mc.diag.portDetail':
    'Another program (or maybe another of your servers that’s already running) is using the port. You can change it and try again.',
  'core.mc.diag.javaTitle': 'This version needs a newer Java',
  'core.mc.diag.javaDetail':
    'The server was compiled with a newer Java version than the one being used. We can download the right one automatically.',
  'core.mc.diag.memoryTitle': 'The server ran out of memory',
  'core.mc.diag.memoryDetail':
    'The RAM currently assigned isn’t enough. Raising it usually fixes it, as long as your computer has room to spare.',
  'core.mc.diag.eulaTitle': 'The Minecraft EULA hasn’t been accepted',
  'core.mc.diag.eulaDetail':
    'Mojang requires accepting its terms before running a server. It only needs to be confirmed once per server.',
  'core.mc.diag.portDetailShort': 'Another program is using the same port.',
  'core.mc.diag.crashTitle': 'The server closed unexpectedly',
  'core.mc.diag.exitTail': 'Exit code {code}. Last lines of the log:\n{tail}',
  'core.mc.diag.exitEmpty': 'Exit code {code}. There were no messages in the log.',
  'core.mc.ping.timeout': 'The server didn’t respond in time.',
  'core.mc.ping.closed': 'The server closed the connection without responding.',
  'core.mc.ping.unexpected': 'Unexpected response from the server.',
  'core.mc.ping.incomplete': 'Incomplete response from the server.',
  'core.mc.ping.unreadable': 'The server returned an unreadable response.',
  'core.mc.check.status': 'The checking service responded {status}.',
  'core.mc.check.unreachable': 'Couldn’t contact the service.',
  'core.mc.onlyMinecraft': 'This operation only exists for Minecraft servers.',
  'core.mc.custom.onlyCustomStart': 'Only custom servers choose their startup file.',
  'core.mc.versions.none': 'There’s no version available for {distribution}.',
  'core.mc.fabric.noLoader': 'Fabric didn’t return any loader version.',
  'core.mc.fabric.noInstaller': 'Fabric didn’t return any installer version.',
  'core.mc.forge.noVersion': 'Forge doesn’t publish any version for Minecraft {version}.',
  'core.mc.mojang.unknown': 'Version {version} doesn’t exist in Mojang’s catalogue.',
  'core.mc.mojang.noServer':
    'Version {version} doesn’t publish a downloadable server. Very old versions don’t come with server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge doesn’t publish any version for Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'NeoForge only has test versions for Minecraft {version} (the latest is {latest}). Choose another version or accept the test version when creating the server.',
  'core.mc.paper.experimental':
    'The latest Paper build for {version} is experimental ({channel}). Choose another version or tick the test-version box when creating the server.',
  'core.mc.paper.noDownload': 'Paper doesn’t publish a server download for {version}.',
  'core.mc.world.nameEmpty': 'Give the world a name.',
  'core.mc.world.nameTooLong': 'The name is too long (40 characters at most).',
  'core.mc.world.nameChars': 'The name can’t contain < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'The name contains invalid characters.',
  'core.mc.world.nameTrailing': 'The name can’t end in a dot or a space.',
  'core.mc.world.nameSuffix': 'That suffix is reserved for dimensions. Choose another name.',
  'core.mc.world.nameReserved': 'The server uses that name for something else. Choose another one.',
  'core.mc.world.nameWindows': 'Windows reserves that name. Choose another one.',
  'core.mc.world.exists': 'A world called {name} already exists.',
  'core.mc.world.missing': 'The world {name} doesn’t exist or is incomplete.',
  'core.mc.world.activeDelete':
    'The active world can’t be deleted. Activate another one first and try again.',
  'core.mc.world.gone': 'The world {name} no longer exists.',
  'core.mc.java.checking': 'Checking Java {major}',
  'core.mc.java.downloading': 'Downloading Java {major}',
  'core.mc.java.installing': 'Installing Java {major}',
}
