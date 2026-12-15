import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'Entfernt wird, was ein Server nicht zeichnet ({size} MB)',
  'core.fa.map.generating': 'Karte wird erzeugt',
  'core.fa.map.failed': 'Factorio hat die Karte nicht erstellt. Sieh ins Serverprotokoll.',
  'core.fa.log.ready': 'Server bereit: Man kann jetzt beitreten.',
  'core.fa.log.saving': 'Spiel wird gespeichert…',
  'core.fa.log.badPassword': '{user} hat versucht, ohne das richtige Passwort beizutreten.',
  'core.fa.log.authFailed': '{user} hat die Factorio-Kontoprüfung nicht bestanden.',
  'core.fa.log.refused': 'Die Verbindung von {user} wurde abgelehnt ({reason}).',
  'core.fa.log.stopping': 'Server wird gestoppt…',
  'core.fa.diag.portTitle': 'Der Port ist schon belegt',
  'core.fa.diag.portDetail':
    'Ein anderes Programm benutzt den Port des Servers. Ändere den Port unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.fa.diag.versionTitle': 'Der Spielstand passt nicht zur installierten Version',
  'core.fa.diag.versionDetail':
    'Ein mit einer neueren Version gespeicherter Spielstand lässt sich mit einer älteren nicht öffnen. Kehre unter Konfiguration → Version zu deiner vorherigen Version zurück.',
  'core.fa.diag.lockTitle': 'Ein anderes Factorio benutzt diesen Ordner schon',
  'core.fa.diag.lockDetail': 'Schließ den laufenden Server und starte ihn erneut.',
  'core.fa.diag.missingTitle': 'Das Spiel dieses Servers fehlt',
  'core.fa.diag.missingDetail':
    'Das Factorio, das dieser Server nutzt, ist nicht da. Installiere es unter Konfiguration → Server neu.',
  'core.fa.diag.cleanTitle': 'Der Server wurde beendet',
  'core.fa.diag.cleanDetail': 'Er wurde normal beendet und hat das Spiel gespeichert.',
  'core.fa.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.fa.diag.unknownDetail':
    'Er endete mit Code {code}. Die letzten Zeilen der Konsole sagen meist, warum.',
  'core.fa.passwordShort': 'Das Passwort muss mindestens {min} Zeichen haben.',
  'core.fa.needSpaceAge': 'Vor dem Erstellen der Karte musst du angeben, ob der Server Space Age hat.',
  'core.fa.needFolder': 'Du musst angeben, aus welchem Ordner Factorio kopiert werden soll.',
  'core.fa.needAccount': 'Du musst angeben, mit welchem Steam-Konto Factorio heruntergeladen werden soll.',
  'core.fa.unknownFolder': 'Es ist nicht bekannt, aus welchem Ordner Factorio kopiert werden soll.',
  'core.fa.install.copying': 'Factorio wird aus deiner vorhandenen Installation kopiert',
  'core.fa.install.downloading': 'Factorio wird von Steam heruntergeladen (etwa 5 GB)',
  'core.fa.install.preparing': 'Server wird vorbereitet',
  'core.fa.noSpaceAge':
    'Dieses Steam-Konto hat kein Space Age, daher kann der Server es nicht nutzen. Erstelle den Server ohne Space Age.',
  'core.fa.install.trimming': 'Entfernt wird, was ein Server nicht braucht',
  'core.fa.rconSilent': 'Der Server läuft, antwortet aber nicht auf die Konsole.',
  'core.fa.notResponding': 'Antwortet nicht.',
  'core.fa.log.saved': 'Spiel gespeichert.',
  'core.fa.mods.noRelease': 'Der Mod {mod} hat keine veröffentlichte Version.',
  'core.fa.mods.baseIsGame': 'Der Basis-Mod ist das Spiel selbst: Er lässt sich nicht entfernen.',
  'core.fa.login.badCredentials': 'factorio.com akzeptiert diesen Benutzernamen und dieses Passwort nicht.',
  'core.fa.login.error': 'factorio.com hat mit einem Fehler geantwortet ({status}).',
  'core.fa.login.noToken': 'factorio.com hat kein Token geliefert.',
  'core.fa.onlyFactorio': 'Diese Aktion gibt es nur für Factorio-Server.',
  'core.fa.autosave.missing': 'Den automatischen Spielstand {name} gibt es nicht.',
  'core.fa.save.inUse': 'Das ist der Spielstand, den der Server spielt: Er lässt sich nicht löschen.',
  'core.fa.mod.whoMissing': 'Du musst angeben, wen.',
  'core.fa.mod.notConnected': '{player} ist nicht verbunden.',
  'core.fa.library.notFactorio':
    'In diesem Ordner ist kein Factorio. Es muss der sein, der „bin“ und „data“ enthält (zum Beispiel ...\\steamapps\\common\\Factorio, der App {appId}).',
  'core.fa.defaultDescription': 'Server von {name}',
  'core.fa.trim.saved': '{size} MB gespart',
}
