import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'Mod-Datei, die du installieren willst',
  'core.en.pickMod.button': 'Diese installieren',
  'core.en.pickMod.filter': 'Enshrouded-Mod (.dll, .zip)',
  'core.en.worldNameChars':
    'Der Weltname darf nur Buchstaben, Zahlen, Leerzeichen, Punkte und Bindestriche enthalten.',
  'core.en.install.downloading': 'Enshrouded wird von Steam heruntergeladen (beim ersten Mal etwa 8,8 GB)',
  'core.en.missingExe':
    'Die ausführbare Datei des Servers fehlt. Installiere ihn unter Konfiguration → Server neu.',
  'core.en.portOpenSilent':
    'Der Server hat seinen Port offen, antwortet aber noch nicht. Meist lädt er noch die Welt.',
  'core.en.notListed':
    'Steam hat unter deiner Adresse keinen Enshrouded-Server registriert. Wenn du ihn gerade erst gestartet hast, gib ihm eine Minute: Der Server meldet sich selbst nach außen an, und das dauert etwas. Der echte Test ist, dass jemand aus einem anderen Netz beitritt.',
  'core.en.log.ready': 'Welt geladen. Der Server nimmt jetzt Spieler an.',
  'core.en.log.difficulty': 'Verwendeter Schwierigkeitsgrad: {preset}.',
  'core.en.log.saving': 'Welt wird gespeichert…',
  'core.en.log.stopping': 'Server wird beendet und die Welt gespeichert…',
  'core.en.log.joined': 'Jemand ist dem Server beigetreten.',
  'core.en.log.left': 'Jemand hat den Server verlassen.',
  'core.en.log.versionMismatch':
    'Jemand hat versucht, mit einer anderen Spielversion als der des Servers beizutreten. Er muss Enshrouded in Steam aktualisieren, oder der Server muss aktualisiert werden.',
  'core.en.log.full': 'Der Server ist voll: Jemand wollte beitreten, aber es war kein Platz.',
  'core.en.log.steamLost':
    'Der Server hat die Verbindung zu Steam verloren. Bis sie zurück ist, findet ihn niemand von außen in der Liste des Spiels.',
  'core.en.log.modFound': 'Mod gefunden: {mod}',
  'core.en.log.modLoading': 'Mod {mod} wird geladen…',
  'core.en.log.modActive': 'Mod {mod} läuft.',
  'core.en.log.modMismatch':
    'Der Mod {mod} passt nicht zu dieser Enshrouded-Version, und ein Teil davon wird nicht funktionieren. Sieh nach, ob sein Autor eine neue Version veröffentlicht hat.',
  'core.en.log.loader': 'Mod-Loader Shroudtopia läuft.',
  'core.en.diag.earlyStopTitle': 'Er wurde während des Starts gestoppt',
  'core.en.diag.earlyStopDetail':
    'Der Befehl zum Beenden kam, bevor der Server die Welt fertig geladen hatte, daher konnte er nicht speichern. Wenn du ihn gerade erst gestartet hattest, geht nichts verloren; wenn schon eine Weile gespielt wurde, stell das letzte Backup wieder her.',
  'core.en.diag.portTitle': 'Der Port ist schon belegt',
  'core.en.diag.portDetail':
    'Ein anderes Programm benutzt den Port des Servers. Ändere den Port unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.en.diag.vcredistTitle': 'Eine Windows-Komponente fehlt',
  'core.en.diag.vcredistDetail':
    'Enshrouded braucht das Visual C++ Redistributable von Microsoft, und es ist nicht installiert. Es ist kostenlos auf der Microsoft-Website erhältlich; starte danach den Server erneut.',
  'core.en.diag.memoryTitle': 'Dem PC ist der Speicher ausgegangen',
  'core.en.diag.memoryDetail':
    'Enshrouded braucht einiges: mindestens 6 GB frei und 12, damit es bequem läuft. Schließ, was du kannst, auch andere Server, und starte ihn erneut.',
  'core.en.diag.steamTitle': 'Keine Verbindung zu Steam möglich',
  'core.en.diag.steamDetail':
    'Der Enshrouded-Server muss mit Steam sprechen, um gefunden zu werden. Prüfe die Internetverbindung und ob die Firewall ihn blockiert.',
  'core.en.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.en.diag.unknownDetail':
    'Exit-Code {code}. Sieh dir die letzten Zeilen der Konsole an, um zu erfahren, was passiert ist.',
  'core.en.log.saved': 'Welt gespeichert.',
  'core.en.loader.noAsset':
    'Die neueste Veröffentlichung von Shroudtopia enthält das Paket mit den Dateien nicht. Versuche es später erneut.',
  'core.en.loader.unzipping': 'Loader wird entpackt',
  'core.en.loader.badPackage':
    'Im Shroudtopia-Paket liegt der Loader nicht dort, wo er erwartet wurde. Am Server wurde nichts verändert.',
  'core.en.mod.badFile':
    'Ein Enshrouded-Mod ist eine .dll-Datei oder eine .zip, die eine enthält. Das ist keins von beidem.',
  'core.en.mod.noDll':
    'Dieses Paket enthält keine .dll, und die lädt Shroudtopia. Prüfe, ob es ein Server-Mod ist und nicht etwas anderes.',
  'core.en.mod.noVersion': 'ohne Version',
  'core.en.onlyEnshrouded': 'Diese Aktion gibt es nur für Enshrouded-Server.',
  'core.en.mod.missingOnDisk': 'Er ist nicht im Serverordner. Wurde er von Hand gelöscht?',
  'core.en.mod.manual': 'von Hand hinzugefügt',
  'core.en.mod.manualHelp':
    'Du hast ihn selbst in den Ordner gelegt, nicht von hier aus. Der Server lädt ihn trotzdem, aber die App kann ihn nicht abschalten oder entfernen.',
  'core.en.world.exists': 'Es gibt schon eine Welt namens {name}.',
  'core.en.world.missing': 'Die Welt {name} gibt es nicht.',
  'core.en.world.deleteActive':
    'Die Welt, in der ihr spielt, lässt sich nicht löschen. Wechsle vorher zu einer anderen.',
  'core.en.mods.removeModsFirst': 'Entferne zuerst die Mods: Ohne Shroudtopia würde keiner geladen.',
  'core.en.mods.installingLoader': 'Shroudtopia, der Mod-Loader, wird installiert',
  'core.en.mods.checking': 'Paket wird geprüft',
  'core.en.mods.exists': 'Es ist schon ein Mod namens {mod} installiert.',
  'core.en.mods.notHere': 'Dieser Mod ist nicht auf diesem Server.',
}
