import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'Mod file you want to install',
  'core.en.pickMod.button': 'Install this one',
  'core.en.pickMod.filter': 'Enshrouded mod (.dll, .zip)',
  'core.en.worldNameChars': 'The world name can only contain letters, numbers, spaces, dots and hyphens.',
  'core.en.install.downloading': 'Downloading Enshrouded from Steam (about 8.8 GB the first time)',
  'core.en.missingExe': 'The server executable is missing. Reinstall it from Configuration → Server.',
  'core.en.portOpenSilent':
    'The server has its port open but isn’t answering yet. It’s usually still loading the world.',
  'core.en.notListed':
    'Steam has no Enshrouded server registered at your address. If you’ve just started it, give it a minute: the server registers itself outwards and it takes a little while. The real test is someone from another network joining.',
  'core.en.log.ready': 'World loaded. The server is now accepting players.',
  'core.en.log.difficulty': 'Difficulty in use: {preset}.',
  'core.en.log.saving': 'Saving the world…',
  'core.en.log.stopping': 'Shutting down the server and saving the world…',
  'core.en.log.joined': 'Someone joined the server.',
  'core.en.log.left': 'Someone left the server.',
  'core.en.log.versionMismatch':
    'Someone tried to join with a different game version from the server’s. They need to update Enshrouded on Steam, or the server needs updating.',
  'core.en.log.full': 'The server is full: someone tried to join and there was no room.',
  'core.en.log.steamLost':
    'The server has lost its connection to Steam. Until it comes back, nobody from outside will find it in the game’s list.',
  'core.en.log.modFound': 'Mod found: {mod}',
  'core.en.log.modLoading': 'Loading the mod {mod}…',
  'core.en.log.modActive': 'Mod {mod} running.',
  'core.en.log.modMismatch':
    'The mod {mod} doesn’t fit this version of Enshrouded and part of what it does won’t work. Check whether its author has published a new version.',
  'core.en.log.loader': 'Shroudtopia mod loader running.',
  'core.en.diag.earlyStopTitle': 'It was stopped while starting',
  'core.en.diag.earlyStopDetail':
    'The shutdown order arrived before the server finished loading the world, so it didn’t have time to save. If you had just started it nothing is lost; if it had been played for a while, restore the latest backup.',
  'core.en.diag.portTitle': 'The port is already in use',
  'core.en.diag.portDetail':
    'Another program is using the server’s port. Change the port in Configuration → Connection or close whatever is using it.',
  'core.en.diag.vcredistTitle': 'A Windows component is missing',
  'core.en.diag.vcredistDetail':
    'Enshrouded needs Microsoft’s Visual C++ Redistributable, and it isn’t installed. It’s a free download from Microsoft’s website; afterwards, start the server again.',
  'core.en.diag.memoryTitle': 'The computer ran out of memory',
  'core.en.diag.memoryDetail':
    'Enshrouded needs a fair amount: 6 GB free at least and 12 to run comfortably. Close what you can —other servers included— and start it again.',
  'core.en.diag.steamTitle': 'It couldn’t connect to Steam',
  'core.en.diag.steamDetail':
    'The Enshrouded server needs to talk to Steam to be found. Check the internet connection and that the firewall isn’t blocking it.',
  'core.en.diag.unknownTitle': 'The server closed unexpectedly',
  'core.en.diag.unknownDetail':
    'Exit code {code}. Look at the last lines of the console to see what happened.',
  'core.en.log.saved': 'World saved.',
  'core.en.loader.noAsset':
    'The latest Shroudtopia release doesn’t include the package with the files. Try again later.',
  'core.en.loader.unzipping': 'Unzipping the loader',
  'core.en.loader.badPackage':
    'The Shroudtopia package doesn’t have the loader where it was expected. Nothing on the server was touched.',
  'core.en.mod.badFile': 'An Enshrouded mod is a .dll file, or a .zip with one inside. That’s neither.',
  'core.en.mod.noDll':
    'That package has no .dll, which is what Shroudtopia loads. Check it’s a server mod and not something else.',
  'core.en.mod.noVersion': 'no version',
  'core.en.onlyEnshrouded': 'This operation only exists for Enshrouded servers.',
  'core.en.mod.missingOnDisk': 'It isn’t in the server folder. Was it deleted by hand?',
  'core.en.mod.manual': 'added by hand',
  'core.en.mod.manualHelp':
    'You put it in the folder yourself, not from here. The server will load it anyway, but the app can’t turn it off or remove it.',
  'core.en.world.exists': 'There’s already a world called {name}.',
  'core.en.world.missing': 'The world {name} doesn’t exist.',
  'core.en.world.deleteActive': 'The world you’re playing in can’t be deleted. Switch to another one first.',
  'core.en.mods.removeModsFirst': 'Remove the mods first: without Shroudtopia none of them would load.',
  'core.en.mods.installingLoader': 'Installing Shroudtopia, the mod loader',
  'core.en.mods.checking': 'Checking the package',
  'core.en.mods.exists': 'There’s already an installed mod called {mod}.',
  'core.en.mods.notHere': 'That mod isn’t on this server.',
}
