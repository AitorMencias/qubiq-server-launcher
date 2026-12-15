import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'Das Spiel enthält die Schwierigkeitsvorlage {file} nicht. Installiere den Server unter Konfiguration → Server neu.',
  'core.pz.firstStart.exited':
    'Der Server hat sich beim ersten Start beendet. Sieh ins Protokoll der Instanz.',
  'core.pz.firstStart.timeout':
    'Der Server ist in zehn Minuten nicht gestartet. Installiere ihn unter Konfiguration → Server neu.',
  'core.pz.firstStart.generating': 'Welt wird erzeugt ({seconds} s)',
  'core.pz.firstStart.stopping': 'Server wird gespeichert und gestoppt',
  'core.pz.adminPasswordShort':
    'Das Administratorpasswort muss mindestens {min} Zeichen haben: Damit bestimmt man über das ganze Spiel.',
  'core.pz.adminPasswordChars':
    'Das Administratorpasswort darf keine Leerzeichen oder Anführungszeichen enthalten.',
  'core.pz.serverPasswordShort': 'Das Serverpasswort muss mindestens {min} Zeichen haben.',
  'core.pz.needDifficulty': 'Du musst einen Schwierigkeitsgrad für das Spiel wählen.',
  'core.pz.install.downloading':
    'Project Zomboid wird von Steam heruntergeladen (beim ersten Mal etwa 6,7 GB)',
  'core.pz.install.firstStart': 'Der Server startet zum ersten Mal',
  'core.pz.install.applying': 'Deine Auswahl wird übernommen',
  'core.pz.missingJava':
    'Das Java, das mit dem Zomboid-Server kommt, fehlt. Installiere ihn unter Konfiguration → Server neu.',
  'core.pz.rconSilent': 'Der Server läuft, antwortet aber nicht auf die Konsole.',
  'core.pz.log.joining': '{player} versucht beizutreten…',
  'core.pz.log.ready': 'Welt geladen. Der Server nimmt jetzt Spieler an.',
  'core.pz.log.adminCreated': 'Administratorkonto {name} erstellt.',
  'core.pz.log.playing': '{player} spielt jetzt.',
  'core.pz.log.modMissing':
    'Der Mod {mod} wurde nicht gefunden: Der Server macht ohne ihn weiter. Sieh unter Konfiguration → Mods nach.',
  'core.pz.log.modLoaded': 'Mod geladen: {mod}.',
  'core.pz.log.saving': 'Spiel wird gespeichert…',
  'core.pz.log.stopping': 'Server wird gestoppt…',
  'core.pz.log.upnpSearching':
    'Es wird ein Router gesucht, der Ports selbst öffnet. Die App schaltet das ab, daher sollte es nicht lange dauern.',
  'core.pz.log.upnpNone':
    'Dein Router öffnet Ports nicht selbst. Wenn Leute von außen beitreten sollen, sieh unter Konfiguration → Verbindung nach.',
  'core.pz.diag.portTitle': 'Der Port ist schon belegt',
  'core.pz.diag.portDetail':
    'Ein anderes Programm benutzt den Port des Servers. Ändere den Port unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.pz.diag.memoryTitle': 'Der Speicher ist ausgegangen',
  'core.pz.diag.memoryDetail':
    'Zomboid braucht einiges, und Build 42 mehr als die vorherige. Erhöhe den Speicher unter Konfiguration → Einstellungen oder schließ etwas, um Platz zu schaffen.',
  'core.pz.diag.filesTitle': 'Ein Teil des Spiels fehlt',
  'core.pz.diag.filesDetail':
    'Dem Server fehlen Dateien. Installiere ihn unter Konfiguration → Server neu: Dabei wird geprüft, was da ist, ohne alles neu herunterzuladen.',
  'core.pz.diag.cleanTitle': 'Der Server wurde beendet',
  'core.pz.diag.cleanDetail': 'Er wurde normal beendet und hat das Spiel gespeichert.',
  'core.pz.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.pz.diag.unknownDetail':
    'Exit-Code {code}. Sieh dir die letzten Zeilen der Konsole an, um zu erfahren, was passiert ist.',
  'core.pz.mods.downloading': 'Mod wird aus dem Steam Workshop heruntergeladen',
  'core.pz.mods.noModInside':
    'Im Download steckt kein Mod. Vielleicht ist es ein Workshop-Objekt, das kein Mod ist (eine Bilderkarte, eine einzelne Übersetzung), oder der Autor hat es falsch hochgeladen.',
  'core.pz.mods.placing': 'Mod wird auf den Server gelegt',
  'core.pz.mods.emptyItem': 'Das Workshop-Objekt war leer.',
  'core.pz.mods.notDownloaded': 'Er ist noch nicht heruntergeladen.',
  'core.pz.mods.wrongVersion': 'Er passt nicht zu dieser Spielversion: Er ist für {versions} gemacht.',
  'core.pz.mods.noVersionFolder':
    'Er hat keinen Versionsordner, daher findet der Server ihn nicht. Er ist auf die alte Art gemacht.',
  'core.pz.mods.missingDeps': 'Er braucht andere Mods, die fehlen: {mods}.',
  'core.pz.onlyZomboid': 'Diese Aktion gibt es nur für Project-Zomboid-Server.',
  'core.pz.ini.notWritten':
    'Der Server hat seine Konfiguration noch nicht geschrieben. Starte ihn einmal und komm hierher zurück.',
  'core.pz.ini.rconPassword': 'es ist das Passwort der Fernkonsole, das die App verwaltet',
  'core.pz.ini.managed': 'die App verwaltet es und schreibt es bei jedem Start neu',
  'core.pz.ini.managedKey':
    '{key} verwaltet die App: Ändere es unter Konfiguration, nicht hier, sonst geht es beim nächsten Start verloren.',
  'core.pz.ini.notAccepted': 'Der Server hat {key} nicht angenommen: {answer}',
  'core.pz.sandbox.notWritten':
    'Der Server hat die Spielregeln noch nicht geschrieben. Starte ihn einmal und komm hierher zurück.',
  'core.pz.sandbox.version': 'es ist die Formatversion, die das Spiel setzt',
  'core.pz.notConnected': '{player} ist nicht verbunden.',
  'core.pz.account.needBoth': 'Benutzername und Passwort werden beide gebraucht.',
  'core.pz.account.nameSpaces': 'Der Benutzername darf keine Leerzeichen enthalten.',
  'core.pz.account.passwordChars': 'Das Passwort darf keine Leerzeichen oder Anführungszeichen enthalten.',
  'core.pz.account.exists': 'Es gibt schon ein Konto {name}.',
  'core.pz.account.passwordEmpty': 'Das Passwort darf nicht leer sein.',
  'core.pz.mods.badLink':
    'Das ist kein Workshop-Mod. Füge seinen Link (den aus der Browserleiste) oder seine Nummer ein.',
  'core.pz.mods.already': 'Dieser Mod ist schon auf diesem Server.',
  'core.pz.mods.otherGame': 'Dieses Workshop-Objekt ist für ein anderes Spiel, nicht für Project Zomboid.',
  'core.pz.mods.notHere': 'Dieser Mod ist nicht auf diesem Server.',
  'core.pz.needRunning':
    'Der Server muss laufen: In Zomboid liegen die Konten in der Datenbank des Servers selbst, und nur er kann sie ändern.',
  'core.pz.whoMissing': 'Du musst angeben, wen.',
  'core.pz.order.ban':
    'Der Server hat den Sperrbefehl nicht verstanden und daher nichts getan. Er antwortete: {answer}',
  'core.pz.order.setRole':
    'Der Server hat den Befehl zum Ändern der Zugriffsstufe nicht verstanden und daher nichts getan. Er antwortete: {answer}',
  'core.pz.order.kick':
    'Der Server hat den Befehl zum Rauswerfen nicht verstanden und daher nichts getan. Er antwortete: {answer}',
  'core.pz.order.addAccount':
    'Der Server hat den Befehl zum Erstellen des Kontos nicht verstanden und daher nichts getan. Er antwortete: {answer}',
  'core.pz.order.setPassword':
    'Der Server hat den Befehl zum Ändern des Passworts nicht verstanden und daher nichts getan. Er antwortete: {answer}',
  'core.pz.ini.noAnswer': 'keine Antwort',
  'core.pz.log.saved': 'Spiel gespeichert.',
  'core.pz.notResponding': 'Antwortet nicht.',
}
