import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'Die Kartengröße muss zwischen {min} und {max} Metern liegen.',
  'core.rust.seedRange': 'Der Seed muss eine Zahl zwischen 1 und {max} sein.',
  'core.rust.unknownSetting': 'Rust hat keine Einstellung namens {key}.',
  'core.rust.install.downloading': 'Rust wird von Steam heruntergeladen (beim ersten Mal etwa 5,5 GB)',
  'core.rust.install.reapplyOxide': 'Oxide wird wieder eingesetzt',
  'core.rust.missingExe':
    'Die ausführbare Datei des Servers fehlt. Installiere ihn unter Konfiguration → Server neu.',
  'core.rust.rconPortBusy':
    'Port {port} (TCP), über den die App mit dem Server spricht, ist von einem anderen Programm belegt. Ändere den Serverport unter Konfiguration → Verbindung.',
  'core.rust.stopWhileGenerating':
    'Rust reagiert nicht auf den Stopp-Befehl, während es die Karte erzeugt. Es stoppt mit Speichern, sobald es fertig ist: bei einer großen Karte nach ein paar Minuten.',
  'core.rust.portOpenSilent':
    'Der Server hat seinen Port offen, antwortet aber noch nicht. Meist erzeugt er noch die Karte.',
  'core.rust.notListed':
    'Steam hat unter deiner Adresse keinen Rust-Server registriert. Wenn du ihn gerade erst gestartet hast, gib ihm eine Minute: Der Server meldet sich selbst nach außen an, sobald die Karte fertig ist. Der echte Test ist, dass jemand aus einem anderen Netz beitritt.',
  'core.rust.log.ready': 'Karte geladen. Der Server nimmt jetzt Spieler an.',
  'core.rust.log.preparingMap':
    'Karte wird vorbereitet ({size} m, Seed {seed}). Ist sie neu, dauert das Erzeugen ein paar Minuten.',
  'core.rust.log.loadingSave': 'Das Gebaute wird wiederhergestellt ({count} Kartenobjekte)…',
  'core.rust.log.steamReady': 'Mit Steam verbunden: Der Server erscheint jetzt in der Liste des Spiels.',
  'core.rust.log.saving': 'Karte wird gespeichert…',
  'core.rust.log.stopping': 'Server wird beendet…',
  'core.rust.log.rconBadPassword':
    'Etwas hat versucht, mit einem falschen Passwort in die Fernkonsole des Servers zu kommen.',
  'core.rust.log.oxideLoading': 'Oxide, der Plugin-Loader, wird geladen…',
  'core.rust.log.oxideCompiler': 'Oxide lädt seinen Compiler herunter (nur beim ersten Mal).',
  'core.rust.log.pluginLoaded': 'Plugin läuft: {plugin} (Version {version}).',
  'core.rust.log.pluginBroken':
    'Das Plugin {plugin} lässt sich mit dieser Rust-Version nicht kompilieren: Es wird nicht funktionieren. Suche unter Konfiguration → Plugins nach einer neuen Version.',
  'core.rust.diag.cleanTitle': 'Der Server wurde beendet',
  'core.rust.diag.cleanDetail':
    'Er wurde normal beendet und hat die Karte gespeichert (jemand hat „quit“ über die Konsole geschickt).',
  'core.rust.diag.portTitle': 'Der Port ist schon belegt',
  'core.rust.diag.portDetail':
    'Ein anderes Programm benutzt einen der Ports des Servers (den Spielport oder die nächsten beiden). Ändere den Port unter Konfiguration → Verbindung oder schließ, was ihn benutzt.',
  'core.rust.diag.memoryTitle': 'Dem PC ist der Speicher ausgegangen',
  'core.rust.diag.memoryDetail':
    'Rust ist der schwerste von allen: Eine mittlere Karte braucht schon zum Starten über 4 GB. Schließ, was du kannst, auch andere Server, oder wähle beim nächsten Wipe eine kleinere Karte.',
  'core.rust.diag.oxideTitle': 'Oxide passt nicht zu dieser Rust-Version',
  'core.rust.diag.oxideDetail':
    'Der Plugin-Loader stammt aus einer anderen Spielversion. Sieh unter Konfiguration → Plugins nach: Wenn das neue Oxide schon da ist, lässt es sich wieder einsetzen; wenn nicht, bringt Entfernen den Server in den Zustand, in dem er von Steam kam.',
  'core.rust.diag.unknownTitle': 'Der Server wurde unerwartet beendet',
  'core.rust.diag.unknownDetail':
    'Exit-Code {code}. Sieh dir die letzten Zeilen der Konsole an, um zu erfahren, was passiert ist.',
  'core.rust.log.saved': 'Karte gespeichert.',
  'core.rust.oxide.noLatest':
    'uMod sagt nicht, welches die neueste Oxide-Version ist. Versuche es später erneut.',
  'core.rust.oxide.notLatestBuild':
    'Der Server hat nicht die neueste Rust-Version, und Oxide erscheint nur für die neueste. Aktualisiere den Server zuerst unter Konfiguration → Server.',
  'core.rust.oxide.onlyPublic':
    'Oxide wird nur auf der üblichen Rust-Version installiert, nicht auf Testzweigen.',
  'core.rust.oxide.notYet':
    'Für die Rust-Version dieses Monats ist Oxide noch nicht erschienen. Das dauert nach dem Patch meist ein paar Stunden; bis dahin läuft der Server, aber ohne Plugins.',
  'core.rust.oxide.badPackage':
    'Das Oxide-Paket enthält nicht das Erwartete. Am Server wurde nichts verändert.',
  'core.rust.umod.unknownAuthor': 'unbekannter Autor',
  'core.rust.umod.notDirect': 'uMod gibt es nicht direkt heraus: Man muss es auf seiner Seite besorgen.',
  'core.rust.umod.badName': '{name} ist kein gültiger Plugin-Name.',
  'core.rust.umod.unknown': 'uMod hat kein Rust-Plugin namens {name}.',
  'core.rust.umod.notDirectNamed':
    'uMod gibt {name} nicht direkt heraus: Man muss es auf seiner Seite besorgen.',
  'core.rust.umod.hashMismatch':
    'Die Datei von {name} stimmt nicht mit der von uMod veröffentlichten überein. Sie wurde nicht installiert.',
  'core.rust.onlyRust': 'Diese Aktion gibt es nur für Rust-Server.',
  'core.rust.playerGone': '{player} ist nicht mehr auf dem Server.',
  'core.rust.plugin.missingOnDisk': 'Es ist nicht im Plugin-Ordner. Wurde es von Hand gelöscht?',
  'core.rust.plugin.manualHelp':
    'Du hast es selbst in den Ordner gelegt, nicht über uMod. Oxide lädt es trotzdem, und es lässt sich hier abschalten oder entfernen, aber die App weiß nicht, woher es kommt, und kann nicht vor neuen Versionen Bescheid geben.',
  'core.rust.oxide.waiting':
    'Das letzte Rust-Update hat Oxide entfernt, und die Version für diesen Monat ist noch nicht da. Bis dahin läuft der Server, aber ohne Plugins. Sieh in ein paar Stunden wieder nach: Sobald sie da ist, wird sie mit einem Klick eingesetzt.',
  'core.rust.oxide.finding': 'Oxide für diese Rust-Version wird gesucht',
  'core.rust.umod.downloading': '{name} wird von uMod heruntergeladen',
  'core.rust.plugin.manual': 'von Hand hinzugefügt',
  'core.rust.wipe.inProgress': 'Auf diesem Server läuft schon ein Wipe.',
  'core.rust.wipe.restarting': 'Der Server startet jetzt neu, um eine neue Karte zu beginnen.',
  'core.rust.wipe.stopping': 'Server wird gestoppt',
  'core.rust.wipe.logStopping': 'Karten-Wipe: Server wird gestoppt.',
  'core.rust.wipe.backingUp': 'Ein Backup der aktuellen Karte wird gespeichert',
  'core.rust.wipe.checkingUpdate': 'Es wird geprüft, ob es eine neue Rust-Version gibt',
  'core.rust.wipe.logUpdating': 'Karten-Wipe: Rust wird aktualisiert.',
  'core.rust.wipe.deleting': 'Karte wird gelöscht',
  'core.rust.wipe.starting': 'Start mit der neuen Karte',
  'core.rust.wipe.scheduledStart': 'Der Patch des Monats ist da: Der geplante Wipe beginnt.',
  'core.rust.wipe.scheduledFailed': 'Der geplante Wipe ist fehlgeschlagen: {message}',
  'core.rust.settingRange': '{name} muss zwischen {min} und {max} liegen.',
  'core.rust.badSteamId': 'Das ist keine Steam-Kennung: Das sind 17 Ziffern, die mit 7656 beginnen.',
  'core.rust.offlineBanNeedsId':
    'Bei gestopptem Server wird über die Steam-Kennung gesperrt: 17 Ziffern, die mit 7656 beginnen.',
  'core.rust.kickNeedsRunning': 'Um jemanden rauszuwerfen, muss der Server laufen.',
  'core.rust.notOnServer': 'Er ist nicht mehr auf dem Server.',
  'core.rust.plugins.removeFirst': 'Entferne zuerst die Plugins: Ohne Oxide würde keins geladen.',
  'core.rust.oxide.removing': 'Oxide-Dateien werden gelöscht',
  'core.rust.oxide.restoring': 'Die Originaldateien des Spiels werden zurückgeholt',
  'core.rust.oxide.waitingShort':
    'Oxide wartet auf seine Version für diesen Monat: Bis sie da ist, würde kein Plugin geladen.',
  'core.rust.plugins.notHere': 'Dieses Plugin ist nicht auf diesem Server.',
  'core.rust.wipe.done': {
    one: 'Karten-Wipe erledigt ({count} Datei).',
    other: 'Karten-Wipe erledigt ({count} Dateien).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Karten-Wipe erledigt ({count} Datei, Blaupausen inklusive).',
    other: 'Karten-Wipe erledigt ({count} Dateien, Blaupausen inklusive).'
  },
  'core.rust.ban.defaultReason': 'Gesperrt über QubiQ',
  'core.rust.wipe.updating': 'Rust wird aktualisiert',
  'core.rust.kick.defaultReason': 'Rausgeworfen',
}
