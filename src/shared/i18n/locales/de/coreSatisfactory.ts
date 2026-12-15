import type { coreSatisfactory as source } from '../es/coreSatisfactory'
import type { Translation } from '../../types'

export const coreSatisfactory: Translation<typeof source> = {
  'core.sf.runFirst.listSessions': 'Um die Spielstände zu sehen, musst du den Server starten.',
  'core.sf.runFirst.createGame': 'Um ein Spiel zu erstellen, musst du den Server starten.',
  'core.sf.runFirst.loadSave': 'Um ein Spiel zu laden, musst du den Server starten.',
  'core.sf.runFirst.saveNow': 'Um das Spiel zu speichern, musst du den Server starten.',
  'core.sf.runFirst.deleteSave': 'Um einen Spielstand zu löschen, musst du den Server starten.',
  'core.sf.runFirst.deleteSession': 'Um ein Spiel zu löschen, musst du den Server starten.',
  'core.sf.runFirst.getOptions': 'Um die Einstellungen zu sehen, musst du den Server starten.',
  'core.sf.runFirst.setOptions': 'Um die Einstellungen zu ändern, musst du den Server starten.',
  'core.sf.runFirst.getGameRules': 'Um die Spielregeln zu sehen, musst du den Server starten.',
  'core.sf.runFirst.setGameRules': 'Um die Spielregeln zu ändern, musst du den Server starten.',
  'core.sf.runFirst.setClientPassword': 'Um das Passwort der Spieler zu ändern, musst du den Server starten.',
  'core.sf.onlySatisfactory': 'Diese Aktion gibt es nur für Satisfactory-Server.',
  'core.sf.session.needsName': 'Das Spiel braucht einen Namen.',
  'core.sf.session.deleteLoaded':
    'Das ist das geladene Spiel. Lade vorher ein anderes, damit du nicht ohne dastehst.',
  'core.sf.mods.already': 'Dieser Mod ist schon auf diesem Server.',
  'core.sf.mods.installingLoader': 'SML, der Mod-Loader, wird installiert',
  'core.sf.mods.notHere': 'Dieser Mod ist nicht auf diesem Server.',
  'core.sf.mods.noLoaderVersion': 'Es gibt keine installierbare SML-Version.',
  'core.sf.mods.noServerAnymore': '{mod} veröffentlicht keine Server-Version mehr.',
  'core.sf.mods.removeModsFirst': 'Entferne zuerst die Mods: Ohne SML würde keiner geladen.',
  'core.sf.mods.notOnDisk': 'Er ist nicht im Serverordner.',
  'core.sf.portBusy':
    'Port {port} ist schon von einem anderen Programm belegt. Ändere ihn unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.sf.reliablePortBusy':
    'Port {port}, den Satisfactory immer für seine Nachrichten nutzt, ist belegt. Fast sicher läuft schon ein anderer Satisfactory-Server: Es kann nur einer gleichzeitig laufen, weil sich dieser Port nicht ändern lässt. Stoppe den anderen und versuche es erneut.',
  'core.sf.exitedOnStart': 'Der Server hat sich beim Start beendet (Code {code}).',
  'core.sf.noAnswer': 'Der Server hat nie geantwortet. Sieh ins Konsolenprotokoll.',
  'core.sf.passwordShort': 'Das Administratorpasswort muss mindestens 4 Zeichen haben.',
  'core.sf.install.downloading': 'Satisfactory wird von Steam heruntergeladen (beim ersten Mal etwa 15 GB)',
  'core.sf.install.firstStart': 'Der Server startet zum ersten Mal',
  'core.sf.install.claiming': 'Der Server bekommt Name und Passwort',
  'core.sf.install.creatingSession': 'Das Spiel {session} wird erstellt',
  'core.sf.missingExe':
    'Die ausführbare Datei des Servers fehlt. Installiere ihn unter Konfiguration → Server neu.',
  'core.sf.notResponding': 'Der Server antwortet nicht.',
  'core.sf.noSession': 'Der Server läuft, aber ohne geladenes Spiel.',
  'core.sf.sessionNotLoaded': 'Das Spiel wurde nicht fertig geladen.',
  'core.sf.log.joined': '{player} ist dem Spiel beigetreten',
  'core.sf.log.directIp':
    'Jemand hat versucht, sich direkt per IP zu verbinden, und das Spiel hat es abgelehnt. Der Server muss in Satisfactory hinzugefügt werden: Server-Manager → Server hinzufügen, mit der Adresse aus der App.',
  'core.sf.log.stopping': 'Der Server wird auf Wunsch der App beendet…',
  'core.sf.log.apiReady': 'Server-Panel bereit. Das Spiel wird geladen…',
  'core.sf.log.sml': 'Mod-Loader SML {version} läuft.',
  'core.sf.log.modLoaded': 'Mod geladen: {mod} {version}',
  'core.sf.diag.portTitle': 'Der Port ist schon belegt',
  'core.sf.diag.portDetail':
    'Ein anderes Programm benutzt diesen Port, oder es läuft ein anderer Satisfactory-Server (es kann nur einen geben: Port 8888 für die Nachrichten des Spiels ist immer derselbe). Ändere den Port unter Konfiguration → Verbindung oder stoppe den anderen Server.',
  'core.sf.diag.crashedTitle': 'Der Server ist abgestürzt',
  'core.sf.diag.crashedDetail':
    'Das Spiel wurde wegen eines internen Fehlers beendet. Wenn es wieder passiert, installiere es unter Konfiguration → Server neu: Dabei werden die Dateien geprüft, ohne alles neu herunterzuladen.',
  'core.sf.diag.memoryTitle': 'Dem PC ist der Speicher ausgegangen',
  'core.sf.diag.memoryDetail':
    'Satisfactory braucht 8 GB frei, und 16 bei großen Spielen oder mehr als vier Spielern. Schließ andere Programme (oder das Spiel, falls es auf diesem PC offen ist) und starte ihn erneut.',
  'core.sf.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.sf.diag.unknownDetail':
    'Exit-Code {code}. Sieh dir die letzten Zeilen der Konsole an, um zu erfahren, was passiert ist.',
  'core.sf.api.claimed': 'Dieser Server wurde schon beansprucht: Das Administratorpasswort ist nötig.',
  'core.sf.api.wrongPassword': 'Das ist nicht das Administratorpasswort dieses Servers.',
  'core.sf.api.noPermission': 'Die App hat auf diesem Server nicht genug Rechte.',
  'core.sf.api.expired': 'Die Sitzung mit dem Server ist abgelaufen. Sie meldet sich von selbst neu an.',
  'core.sf.api.notClaimed': 'Der Server wurde noch nicht beansprucht.',
  'core.sf.api.sessionRunning': 'Auf dem Server läuft ein Spiel.',
  'core.sf.api.timeout': 'Der Server hat nicht rechtzeitig geantwortet.',
  'core.sf.api.unreadable': 'Der Server hat etwas Unverständliches geantwortet ({status}).',
  'core.sf.ficsit.error': 'ficsit.app hat mit einem Fehler geantwortet ({status}).',
  'core.sf.ficsit.empty': 'ficsit.app hat nichts zurückgegeben.',
  'core.sf.ficsit.unreachable': 'ficsit.app war nicht erreichbar: {message}',
  'core.sf.ficsit.anonymous': 'anonym',
  'core.sf.ficsit.clientOnly':
    'Er veröffentlicht nur eine Version fürs Spiel, nicht für Server: Es ist ein Client-Mod, und jeder Spieler installiert ihn bei sich.',
  'core.sf.ficsit.noVersion': 'Der Mod {mod} hat keine veröffentlichte Version, die sich installieren lässt.',
  'core.sf.ficsit.noServerVersion':
    '{mod} veröffentlicht keine Version für dedizierte Server: Es ist ein Client-Mod, und jeder Spieler installiert ihn bei sich.',
  'core.sf.ficsit.noDedicated': '{mod} hat keine Version für dedizierte Server.',
  'core.sf.log.sessionLoaded': 'Spiel geladen.',
}
