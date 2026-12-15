import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': 'The world name can only contain letters, numbers, spaces, dots and hyphens.',
  'core.vh.passwordInName': 'The password can’t be inside the server name: anyone who sees it would know it.',
  'core.vh.install.downloading': 'Downloading Valheim from Steam (about 2 GB the first time)',
  'core.vh.missingExe': 'The server executable is missing. Reinstall it from Configuration → Server.',
  'core.vh.queryPortBusy':
    'Port {query}, which Valheim always uses to be asked about the server, is taken. It’s the one after the game port ({port}) and can’t be changed separately: choose another game port in Configuration → Connection.',
  'core.vh.gamePortClosed': 'The server doesn’t have its game port open.',
  'core.vh.notListed':
    'Steam has no Valheim server registered at your address. If you haven’t ticked “Show it in Steam’s public server list”, that’s normal: this check only works with published servers. The real test is someone from another network joining.',
  'core.vh.log.ready': 'World loaded. The server is now accepting players.',
  'core.vh.log.joinCode': 'Code to join with crossplay: {code}',
  'core.vh.log.joined': 'Someone joined (Steam {id})',
  'core.vh.log.left': 'Someone left (Steam {id})',
  'core.vh.log.bepinex': 'BepInEx mod loader {version} running.',
  'core.vh.log.badDifficulty':
    'The game didn’t understand the chosen difficulty ({value}). It keeps whatever the world had.',
  'core.vh.log.vcredist':
    'Windows is missing Microsoft’s Visual C++ component, which Valheim needs for crossplay. Install it from Microsoft’s website and start the server again.',
  'core.vh.diag.vcredistTitle': 'A Windows component is missing',
  'core.vh.diag.vcredistDetail':
    'Valheim needs Microsoft’s Visual C++ Redistributable for crossplay. It’s a free download from Microsoft’s website; afterwards, start the server again.',
  'core.vh.diag.portTitle': 'The port is already in use',
  'core.vh.diag.portDetail':
    'Another program is using the server’s port, or the next one, which Valheim uses for queries. Change the port in Configuration → Connection or close whatever is using it.',
  'core.vh.diag.vcredistExit':
    'Valheim needs Microsoft’s Visual C++ Redistributable for crossplay, and it isn’t installed. It’s a free download from Microsoft’s website. Meanwhile, you can turn crossplay off in Configuration → Settings.',
  'core.vh.diag.memoryTitle': 'The computer ran out of memory',
  'core.vh.diag.memoryDetail':
    'Valheim doesn’t need much, but if you have other servers or the game itself open there may be no room left. Close something and start it again.',
  'core.vh.diag.crashedTitle': 'The server has failed',
  'core.vh.diag.crashedDetail':
    'The game closed because of an internal error. If it happens again, reinstall it from Configuration → Server: it checks the files without downloading everything again.',
  'core.vh.diag.unknownTitle': 'The server closed unexpectedly',
  'core.vh.diag.unknownDetail':
    'Exit code {code}. Look at the last lines of the console to see what happened.',
  'core.vh.log.saved': 'World saved.',
  'core.vh.ts.unreachable': 'Thunderstore couldn’t be reached: {message}',
  'core.vh.ts.clientOnly':
    'Its author has marked it as a client mod: it does nothing on the server, each player installs it in their own game.',
  'core.vh.ts.badId': '{id} doesn’t have the “Author-Mod” form Thunderstore uses.',
  'core.vh.ts.notPackage':
    'What was downloaded for {mod} doesn’t look like a Thunderstore package: it has no manifest.json. Nothing on the server was touched.',
  'core.vh.ts.pathTooLong':
    'This server’s folder is buried too deep on the disk to carry mods: the path reaches {length} characters and Windows only allows {max}. BepInEx wouldn’t load and the server would start without any mods. Move the app’s data folder somewhere shorter (App settings → Data folder) and try again.',
  'core.vh.ts.preloaderFailed':
    'BepInEx didn’t manage to start, so the server ran without any mods. It’s almost always because the server folder is buried too deep on the disk and the paths go over the 260 characters Windows allows.',
  'core.vh.onlyValheim': 'This operation only exists for Valheim servers.',
  'core.vh.world.exists': 'There’s already a world called {name}.',
  'core.vh.world.missing': 'The world {name} doesn’t exist.',
  'core.vh.world.deleteActive': 'The world you’re playing in can’t be deleted. Switch to another one first.',
  'core.vh.mod.badId':
    'That doesn’t look like an identifier. Valheim goes by Steam ID (17 digits), not by character name: it appears in the console when that person joins.',
  'core.vh.mods.already': 'That mod is already on this server.',
  'core.vh.mods.installingLoader': 'Installing BepInEx, the mod loader',
  'core.vh.mods.notHere': 'That mod isn’t on this server.',
  'core.vh.mods.removeModsFirst': 'Remove the mods first: without BepInEx none of them would load.',
  'core.vh.mods.notOnDisk': 'It isn’t in the server folder.',
}
