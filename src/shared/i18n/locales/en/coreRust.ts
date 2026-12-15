import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'The map size has to be between {min} and {max} metres.',
  'core.rust.seedRange': 'The seed has to be a number between 1 and {max}.',
  'core.rust.unknownSetting': 'Rust has no setting called {key}.',
  'core.rust.install.downloading': 'Downloading Rust from Steam (about 5.5 GB the first time)',
  'core.rust.install.reapplyOxide': 'Putting Oxide back',
  'core.rust.missingExe': 'The server executable is missing. Reinstall it from Configuration → Server.',
  'core.rust.rconPortBusy':
    'Port {port} (TCP), which the app uses to talk to the server, is taken by another program. Change the server port in Configuration → Connection.',
  'core.rust.stopWhileGenerating':
    'Rust ignores the stop order while it generates the map. It will stop, saving, as soon as it finishes: with a big map, a few minutes.',
  'core.rust.portOpenSilent':
    'The server has its port open but isn’t answering yet. It’s usually still generating the map.',
  'core.rust.notListed':
    'Steam has no Rust server registered at your address. If you’ve just started it, give it a minute: the server registers itself outwards as soon as the map is ready. The real test is someone from another network joining.',
  'core.rust.log.ready': 'Map loaded. The server is now accepting players.',
  'core.rust.log.preparingMap':
    'Preparing the map ({size} m, seed {seed}). If it’s new, generating it takes a few minutes.',
  'core.rust.log.loadingSave': 'Restoring what was built ({count} map objects)…',
  'core.rust.log.steamReady': 'Connected to Steam: the server now appears in the game’s list.',
  'core.rust.log.saving': 'Saving the map…',
  'core.rust.log.stopping': 'Shutting down the server…',
  'core.rust.log.rconBadPassword':
    'Something tried to get into the server’s remote console with the wrong password.',
  'core.rust.log.oxideLoading': 'Loading Oxide, the plugin loader…',
  'core.rust.log.oxideCompiler': 'Oxide is downloading its compiler (only the first time).',
  'core.rust.log.pluginLoaded': 'Plugin running: {plugin} (version {version}).',
  'core.rust.log.pluginBroken':
    'The plugin {plugin} doesn’t compile with this version of Rust: it won’t work. Check for a new version in Configuration → Plugins.',
  'core.rust.diag.cleanTitle': 'The server has shut down',
  'core.rust.diag.cleanDetail':
    'It shut down normally, saving the map (someone sent “quit” through the console).',
  'core.rust.diag.portTitle': 'The port is already in use',
  'core.rust.diag.portDetail':
    'Another program is using one of the server’s ports (the game port or the next two). Change the port in Configuration → Connection or close whatever is using it.',
  'core.rust.diag.memoryTitle': 'The computer ran out of memory',
  'core.rust.diag.memoryDetail':
    'Rust is the heaviest of them all: a medium map uses over 4 GB just to start. Close what you can —other servers included— or choose a smaller map on the next wipe.',
  'core.rust.diag.oxideTitle': 'Oxide doesn’t fit this version of Rust',
  'core.rust.diag.oxideDetail':
    'The plugin loader is from another version of the game. Look at Configuration → Plugins: if the new Oxide is out it can be put back, and if not, removing it leaves the server as it came from Steam.',
  'core.rust.diag.unknownTitle': 'The server closed unexpectedly',
  'core.rust.diag.unknownDetail':
    'Exit code {code}. Look at the last lines of the console to see what happened.',
  'core.rust.log.saved': 'Map saved.',
  'core.rust.oxide.noLatest': 'uMod doesn’t say which is the latest Oxide version. Try again later.',
  'core.rust.oxide.notLatestBuild':
    'The server isn’t on the latest version of Rust, and Oxide only comes out for the latest. Update the server first from Configuration → Server.',
  'core.rust.oxide.onlyPublic': 'Oxide only installs on the usual version of Rust, not on test branches.',
  'core.rust.oxide.notYet':
    'Oxide hasn’t come out yet for this month’s Rust version. It usually takes a few hours after the patch; meanwhile the server works, but without plugins.',
  'core.rust.oxide.badPackage':
    'The Oxide package doesn’t contain what was expected. Nothing on the server was touched.',
  'core.rust.umod.unknownAuthor': 'unknown author',
  'core.rust.umod.notDirect': 'uMod doesn’t hand it out directly: you have to get it from its page.',
  'core.rust.umod.badName': '{name} isn’t a valid plugin name.',
  'core.rust.umod.unknown': 'uMod has no Rust plugin called {name}.',
  'core.rust.umod.notDirectNamed': 'uMod doesn’t hand out {name} directly: you have to get it from its page.',
  'core.rust.umod.hashMismatch':
    'The file for {name} doesn’t match the one uMod publishes. It wasn’t installed.',
  'core.rust.onlyRust': 'This operation only exists for Rust servers.',
  'core.rust.playerGone': '{player} is no longer on the server.',
  'core.rust.plugin.missingOnDisk': 'It isn’t in the plugins folder. Was it deleted by hand?',
  'core.rust.plugin.manualHelp':
    'You put it in the folder yourself, not from uMod. Oxide loads it anyway and it can be turned off or removed from here, but the app doesn’t know where it comes from and can’t tell you about new versions.',
  'core.rust.oxide.waiting':
    'The latest Rust update removed Oxide and this month’s version isn’t out yet. Meanwhile the server works, but without plugins. Check again in a few hours: as soon as it’s out, it goes back in with one click.',
  'core.rust.oxide.finding': 'Looking for the Oxide for this version of Rust',
  'core.rust.umod.downloading': 'Downloading {name} from uMod',
  'core.rust.plugin.manual': 'added by hand',
  'core.rust.wipe.inProgress': 'There’s already a wipe in progress on this server.',
  'core.rust.wipe.restarting': 'The server is restarting now to start a new map.',
  'core.rust.wipe.stopping': 'Stopping the server',
  'core.rust.wipe.logStopping': 'Map wipe: stopping the server.',
  'core.rust.wipe.backingUp': 'Saving a backup of the current map',
  'core.rust.wipe.checkingUpdate': 'Checking whether there’s a new version of Rust',
  'core.rust.wipe.logUpdating': 'Map wipe: updating Rust.',
  'core.rust.wipe.deleting': 'Wiping the map',
  'core.rust.wipe.starting': 'Starting with the new map',
  'core.rust.wipe.scheduledStart': 'This month’s patch is out: the scheduled wipe is starting.',
  'core.rust.wipe.scheduledFailed': 'The scheduled wipe failed: {message}',
  'core.rust.settingRange': '{name} has to be between {min} and {max}.',
  'core.rust.badSteamId': 'That isn’t a Steam identifier: it’s 17 digits starting with 7656.',
  'core.rust.offlineBanNeedsId':
    'With the server stopped, bans go by Steam identifier: 17 digits starting with 7656.',
  'core.rust.kickNeedsRunning': 'To kick someone the server has to be running.',
  'core.rust.notOnServer': 'They’re no longer on the server.',
  'core.rust.plugins.removeFirst': 'Remove the plugins first: without Oxide none of them would load.',
  'core.rust.oxide.removing': 'Deleting the Oxide files',
  'core.rust.oxide.restoring': 'Putting back the game’s original files',
  'core.rust.oxide.waitingShort':
    'Oxide is waiting for this month’s version: until it’s out, no plugin would load.',
  'core.rust.plugins.notHere': 'That plugin isn’t on this server.',
  'core.rust.wipe.done': { one: 'Map wipe done ({count} file).', other: 'Map wipe done ({count} files).' },
  'core.rust.wipe.doneBlueprints': {
    one: 'Map wipe done ({count} file, blueprints included).',
    other: 'Map wipe done ({count} files, blueprints included).'
  },
  'core.rust.ban.defaultReason': 'Banned from QubiQ',
  'core.rust.wipe.updating': 'Updating Rust',
  'core.rust.kick.defaultReason': 'Kicked',
}
