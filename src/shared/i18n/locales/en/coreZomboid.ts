import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'The game doesn’t include the difficulty preset {file}. Reinstall the server from Configuration → Server.',
  'core.pz.firstStart.exited': 'The server closed during its first start. Check the instance log.',
  'core.pz.firstStart.timeout':
    'The server didn’t manage to start within ten minutes. Try reinstalling it from Configuration → Server.',
  'core.pz.firstStart.generating': 'Generating the world ({seconds} s)',
  'core.pz.firstStart.stopping': 'Saving and stopping the server',
  'core.pz.adminPasswordShort':
    'The administrator password has to be at least {min} characters long: it gives control over the whole game.',
  'core.pz.adminPasswordChars': 'The administrator password can’t contain spaces or quotes.',
  'core.pz.serverPasswordShort': 'The server password has to be at least {min} characters long.',
  'core.pz.needDifficulty': 'You need to choose a difficulty for the game.',
  'core.pz.install.downloading': 'Downloading Project Zomboid from Steam (about 6.7 GB the first time)',
  'core.pz.install.firstStart': 'Starting the server for the first time',
  'core.pz.install.applying': 'Applying what you chose',
  'core.pz.missingJava':
    'The Java that comes with the Zomboid server is missing. Reinstall it from Configuration → Server.',
  'core.pz.rconSilent': 'The server is running, but it doesn’t answer the console.',
  'core.pz.log.joining': '{player} is trying to join…',
  'core.pz.log.ready': 'World loaded. The server is now accepting players.',
  'core.pz.log.adminCreated': 'Administrator account {name} created.',
  'core.pz.log.playing': '{player} is now playing.',
  'core.pz.log.modMissing':
    'The mod {mod} can’t be found: the server will carry on without it. Check it in Configuration → Mods.',
  'core.pz.log.modLoaded': 'Mod loaded: {mod}.',
  'core.pz.log.saving': 'Saving the game…',
  'core.pz.log.stopping': 'Stopping the server…',
  'core.pz.log.upnpSearching':
    'Looking for a router that opens ports by itself. The app leaves this off, so it shouldn’t take long.',
  'core.pz.log.upnpNone':
    'Your router doesn’t open ports by itself. If you want people from outside to join, see Configuration → Connection.',
  'core.pz.diag.portTitle': 'The port is already in use',
  'core.pz.diag.portDetail':
    'Another program is using the server’s port. Change the port in Configuration → Connection or close whatever is using it.',
  'core.pz.diag.memoryTitle': 'It ran out of memory',
  'core.pz.diag.memoryDetail':
    'Zomboid needs a fair amount, and Build 42 more than the previous one. Raise its memory in Configuration → Settings, or close something to make room.',
  'core.pz.diag.filesTitle': 'Part of the game is missing',
  'core.pz.diag.filesDetail':
    'The server is missing files. Reinstall it from Configuration → Server: it checks what’s there without downloading everything again.',
  'core.pz.diag.cleanTitle': 'The server has shut down',
  'core.pz.diag.cleanDetail': 'It shut down normally, saving the game.',
  'core.pz.diag.unknownTitle': 'The server closed unexpectedly',
  'core.pz.diag.unknownDetail':
    'Exit code {code}. Look at the last lines of the console to see what happened.',
  'core.pz.mods.downloading': 'Downloading the mod from the Steam Workshop',
  'core.pz.mods.noModInside':
    'What was downloaded has no mod inside. It may be a Workshop item that isn’t a mod (an image map, a standalone translation) or its author may have uploaded it wrong.',
  'core.pz.mods.placing': 'Putting the mod on the server',
  'core.pz.mods.emptyItem': 'The Workshop item was empty.',
  'core.pz.mods.notDownloaded': 'It hasn’t been downloaded yet.',
  'core.pz.mods.wrongVersion': 'It doesn’t work with this version of the game: it’s made for {versions}.',
  'core.pz.mods.noVersionFolder':
    'It has no version folder, so the server can’t find it. It’s made the old way.',
  'core.pz.mods.missingDeps': 'It needs other mods that aren’t there: {mods}.',
  'core.pz.onlyZomboid': 'This operation only exists for Project Zomboid servers.',
  'core.pz.ini.notWritten':
    'The server hasn’t written its configuration yet. Start it once and come back here.',
  'core.pz.ini.rconPassword': 'it’s the remote console password, which the app manages',
  'core.pz.ini.managed': 'the app manages it and rewrites it on every start',
  'core.pz.ini.managedKey':
    '{key} is managed by the app: change it in Configuration, not here, or it will be lost on the next start.',
  'core.pz.ini.notAccepted': 'The server didn’t accept {key}: {answer}',
  'core.pz.sandbox.notWritten':
    'The server hasn’t written the game rules yet. Start it once and come back here.',
  'core.pz.sandbox.version': 'it’s the format version, set by the game',
  'core.pz.notConnected': '{player} isn’t connected.',
  'core.pz.account.needBoth': 'The username and its password are both needed.',
  'core.pz.account.nameSpaces': 'The username can’t contain spaces.',
  'core.pz.account.passwordChars': 'The password can’t contain spaces or quotes.',
  'core.pz.account.exists': 'There’s already an account {name}.',
  'core.pz.account.passwordEmpty': 'The password can’t be empty.',
  'core.pz.mods.badLink':
    'That isn’t a Workshop mod. Paste its link (the one in the browser bar) or its number.',
  'core.pz.mods.already': 'That mod is already on this server.',
  'core.pz.mods.otherGame': 'That Workshop item is for another game, not Project Zomboid.',
  'core.pz.mods.notHere': 'That mod isn’t on this server.',
  'core.pz.needRunning':
    'The server has to be running: in Zomboid accounts live in the server’s own database and only it can change them.',
  'core.pz.whoMissing': 'You need to say who.',
  'core.pz.order.ban': 'The server didn’t understand the ban order, so it did nothing. It answered: {answer}',
  'core.pz.order.setRole':
    'The server didn’t understand the order to change the access level, so it did nothing. It answered: {answer}',
  'core.pz.order.kick':
    'The server didn’t understand the kick order, so it did nothing. It answered: {answer}',
  'core.pz.order.addAccount':
    'The server didn’t understand the order to create the account, so it did nothing. It answered: {answer}',
  'core.pz.order.setPassword':
    'The server didn’t understand the order to change the password, so it did nothing. It answered: {answer}',
  'core.pz.ini.noAnswer': 'no answer',
  'core.pz.log.saved': 'Game saved.',
  'core.pz.notResponding': 'Not responding.',
}
