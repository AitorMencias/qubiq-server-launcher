import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars':
    'Der Weltname darf nur Buchstaben, Zahlen, Leerzeichen, Punkte und Bindestriche enthalten.',
  'core.vh.passwordInName':
    'Das Passwort darf nicht im Servernamen stehen: Jeder, der ihn sieht, würde es kennen.',
  'core.vh.install.downloading': 'Valheim wird von Steam heruntergeladen (beim ersten Mal etwa 2 GB)',
  'core.vh.missingExe':
    'Die ausführbare Datei des Servers fehlt. Installiere ihn unter Konfiguration → Server neu.',
  'core.vh.queryPortBusy':
    'Port {query}, über den Valheim immer Anfragen zum Server beantwortet, ist belegt. Es ist der nach dem Spielport ({port}) und lässt sich nicht getrennt ändern: Wähle unter Konfiguration → Verbindung einen anderen Spielport.',
  'core.vh.gamePortClosed': 'Der Server hat seinen Spielport nicht geöffnet.',
  'core.vh.notListed':
    'Steam hat unter deiner Adresse keinen Valheim-Server registriert. Wenn du „In der öffentlichen Steam-Serverliste anzeigen“ nicht angehakt hast, ist das normal: Diese Prüfung funktioniert nur bei veröffentlichten Servern. Der echte Test ist, dass jemand aus einem anderen Netz beitritt.',
  'core.vh.log.ready': 'Welt geladen. Der Server nimmt jetzt Spieler an.',
  'core.vh.log.joinCode': 'Code zum Beitreten per Crossplay: {code}',
  'core.vh.log.joined': 'Jemand ist beigetreten (Steam {id})',
  'core.vh.log.left': 'Jemand ist gegangen (Steam {id})',
  'core.vh.log.bepinex': 'Mod-Loader BepInEx {version} läuft.',
  'core.vh.log.badDifficulty':
    'Das Spiel hat den gewählten Schwierigkeitsgrad nicht verstanden ({value}). Es bleibt bei dem, den die Welt hatte.',
  'core.vh.log.vcredist':
    'Windows fehlt die Visual-C++-Komponente von Microsoft, die Valheim für Crossplay braucht. Installiere sie von der Microsoft-Website und starte den Server erneut.',
  'core.vh.diag.vcredistTitle': 'Eine Windows-Komponente fehlt',
  'core.vh.diag.vcredistDetail':
    'Valheim braucht für Crossplay das Visual C++ Redistributable von Microsoft. Es ist kostenlos auf der Microsoft-Website erhältlich; starte danach den Server erneut.',
  'core.vh.diag.portTitle': 'Der Port ist schon belegt',
  'core.vh.diag.portDetail':
    'Ein anderes Programm benutzt den Port des Servers oder den nächsten, den Valheim für Anfragen nutzt. Ändere den Port unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.vh.diag.vcredistExit':
    'Valheim braucht für Crossplay das Visual C++ Redistributable von Microsoft, und es ist nicht installiert. Es ist kostenlos auf der Microsoft-Website erhältlich. Bis dahin kannst du Crossplay unter Konfiguration → Einstellungen abschalten.',
  'core.vh.diag.memoryTitle': 'Dem PC ist der Speicher ausgegangen',
  'core.vh.diag.memoryDetail':
    'Valheim braucht wenig, aber wenn andere Server oder das Spiel selbst offen sind, bleibt vielleicht kein Platz. Schließ etwas und starte ihn erneut.',
  'core.vh.diag.crashedTitle': 'Der Server ist abgestürzt',
  'core.vh.diag.crashedDetail':
    'Das Spiel wurde wegen eines internen Fehlers beendet. Wenn es wieder passiert, installiere es unter Konfiguration → Server neu: Dabei werden die Dateien geprüft, ohne alles neu herunterzuladen.',
  'core.vh.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.vh.diag.unknownDetail':
    'Exit-Code {code}. Sieh dir die letzten Zeilen der Konsole an, um zu erfahren, was passiert ist.',
  'core.vh.log.saved': 'Welt gespeichert.',
  'core.vh.ts.unreachable': 'Thunderstore war nicht erreichbar: {message}',
  'core.vh.ts.clientOnly':
    'Sein Autor hat ihn als Client-Mod markiert: Auf dem Server bewirkt er nichts, jeder Spieler installiert ihn in seinem Spiel.',
  'core.vh.ts.badId': '{id} hat nicht die Form „Autor-Mod“, die Thunderstore verwendet.',
  'core.vh.ts.notPackage':
    'Was für {mod} heruntergeladen wurde, sieht nicht nach einem Thunderstore-Paket aus: Es enthält keine manifest.json. Am Server wurde nichts verändert.',
  'core.vh.ts.pathTooLong':
    'Der Ordner dieses Servers liegt zu tief auf dem Laufwerk, um Mods zu tragen: Der Pfad erreicht {length} Zeichen, und Windows erlaubt nur {max}. BepInEx würde nicht laden, und der Server würde ohne Mods starten. Verschiebe den Datenordner der App an einen kürzeren Ort (App-Einstellungen → Datenordner) und versuche es erneut.',
  'core.vh.ts.preloaderFailed':
    'BepInEx ist nicht gestartet, daher lief der Server ohne Mods. Fast immer liegt der Serverordner zu tief auf dem Laufwerk, und die Pfade überschreiten die 260 Zeichen, die Windows erlaubt.',
  'core.vh.onlyValheim': 'Diese Aktion gibt es nur für Valheim-Server.',
  'core.vh.world.exists': 'Es gibt schon eine Welt namens {name}.',
  'core.vh.world.missing': 'Die Welt {name} gibt es nicht.',
  'core.vh.world.deleteActive':
    'Die Welt, in der ihr spielt, lässt sich nicht löschen. Wechsle vorher zu einer anderen.',
  'core.vh.mod.badId':
    'Das sieht nicht nach einer Kennung aus. Valheim richtet sich nach der Steam-ID (17 Ziffern), nicht nach dem Charakternamen: Sie erscheint in der Konsole, wenn die Person beitritt.',
  'core.vh.mods.already': 'Dieser Mod ist schon auf diesem Server.',
  'core.vh.mods.installingLoader': 'BepInEx, der Mod-Loader, wird installiert',
  'core.vh.mods.notHere': 'Dieser Mod ist nicht auf diesem Server.',
  'core.vh.mods.removeModsFirst': 'Entferne zuerst die Mods: Ohne BepInEx würde keiner geladen.',
  'core.vh.mods.notOnDisk': 'Er ist nicht im Serverordner.',
}
