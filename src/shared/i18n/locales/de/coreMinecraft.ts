import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Serverordner, den du übernehmen willst',
  'core.mc.pickImport.button': 'Diesen Ordner wählen',
  'core.mc.pickStart.title': 'Datei, mit der der Server startet',
  'core.mc.pickStart.button': 'Damit starten',
  'core.mc.pickStart.filter': 'Startdatei (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'Der Server ist jetzt in QubiQ, aber nicht alles in {path} konnte gelöscht werden. Es wird nicht mehr gebraucht: Lösch es, wann du willst.',
  'core.mc.custom.noVersionChange':
    'Bei einem eigenen Server wird die Version nicht in der App gewechselt: Was in seinem Ordner liegt, bestimmt sein Modpack oder sein Installer.',
  'core.mc.version.noServer': '{type} veröffentlicht keinen Server für Version {version}.',
  'core.mc.import.incomplete':
    'Dieser Server wurde nicht vollständig übernommen, und sein Ordner ist noch, wo er war. Lösch ihn und füge ihn erneut hinzu (im erweiterten Modus kannst du es auch mit „Server neu installieren“ erneut versuchen).',
  'core.mc.props.unknown': 'Unbekannte Einstellung beim Erstellen des Servers: {key}',
  'core.mc.props.invalid': 'Ungültiger Wert für {name}: {value}',
  'core.mc.content.unsupported': 'Dieser Servertyp unterstützt keine Plugins oder Mods.',
  'core.mc.content.worldConfig': 'Einstellungen dieser Welt ({world})',
  'core.mc.content.defaultConfigs': 'Vorlage, die neue Welten kopieren',
  'core.mc.content.tooBigNote': 'Zu groß, um es hier zu bearbeiten',
  'core.mc.content.badPath': 'Ungültiger Konfigurationspfad.',
  'core.mc.content.notContent': 'Diese Datei gehört weder zu einem Plugin noch zu einem Mod.',
  'core.mc.content.notEditable': 'Dieses Format lässt sich in der App nicht bearbeiten.',
  'core.mc.content.tooBig': 'Die Datei ist zu groß, um sie hier zu bearbeiten.',
  'core.mc.content.notUtf8Reason': 'die Datei ist nicht in UTF-8',
  'core.mc.content.notUtf8':
    'Die Datei ist nicht in UTF-8 gespeichert und könnte beim Schreiben beschädigt werden. Öffne sie mit einem Texteditor.',
  'core.mc.content.changed':
    'Die Datei hat sich geändert, seit du sie geöffnet hast: Vielleicht hat das Plugin sie selbst neu geschrieben, oder du hast sie von Hand bearbeitet. Öffne sie erneut, um den aktuellen Inhalt zu sehen.',
  'core.mc.content.notUtf8Short': 'Die Datei ist nicht in UTF-8 gespeichert: Öffne sie mit einem Texteditor.',
  'core.mc.content.roundTrip':
    'Nicht gespeichert: Das Ergebnis ließ sich nicht genauso lesen wie das Original. Bitte sag uns Bescheid.',
  'core.mc.content.badFileName': 'Ungültiger Dateiname.',
  'core.mc.official.missing':
    'Die App enthält {plugin} nicht. Bei einer Installation bitte neu installieren; in der Entwicklung lädt es „npm run plugins“.',
  'core.mc.official.unknown': 'Das offizielle Plugin {id} gibt es nicht.',
  'core.mc.official.incompatible': '{plugin} ist mit diesem Servertyp nicht kompatibel.',
  'core.mc.official.unsupported': 'Dieser Servertyp unterstützt keine Plugins.',
  'core.mc.official.noConfig': 'Es gibt noch keine Konfiguration von {plugin}. Installiere es zuerst.',
  'core.mc.official.partialSave':
    'Konnte nicht gespeichert werden: {labels}. Deine {file} hat diese Optionen nicht, und die Vorlage der App auch nicht; vielleicht hat das Plugin sein Format geändert. Der Rest wurde gespeichert.',
  'core.mc.start.outside': 'Die Startdatei muss im Serverordner liegen.',
  'core.mc.start.badType': 'Die Startdatei muss eine .bat, .cmd oder .jar sein.',
  'core.mc.start.generated': '{file} erzeugt QubiQ bei jedem Start aus dem Original. Wähle das Original.',
  'core.mc.start.missing': 'Die Startdatei {file} gibt es nicht.',
  'core.mc.folder.notAbsolute': 'Der Ordnerpfad ist nicht vollständig.',
  'core.mc.folder.missing': 'Diesen Ordner gibt es nicht.',
  'core.mc.folder.link': 'Dieser Ordner ist eine Verknüpfung zu einem anderen. Wähle den echten Ordner.',
  'core.mc.folder.notFolder': 'Das ist kein Ordner.',
  'core.mc.folder.drive': 'Ein ganzes Laufwerk lässt sich nicht übernehmen. Wähle den Serverordner.',
  'core.mc.folder.isQubiq': 'Dieser Ordner gehört schon zu QubiQ.',
  'core.mc.folder.containsQubiq':
    'Dieser Ordner enthält die Daten von QubiQ. Wähle den Serverordner, nicht einen, der sie enthält.',
  'core.mc.folder.personal':
    'Das ist ein persönlicher oder Systemordner (Desktop, Dokumente, Downloads...). Wähle den Serverordner, nicht den, der ihn enthält: Er wird komplett verschoben.',
  'core.mc.folder.notMinecraft':
    'Das sieht nicht nach einem Minecraft-Server aus: Es gibt keine server.properties, keine eula.txt und nichts, was ihn startet. Wähle den Ordner, in dem die run.bat (oder die .jar) des Servers liegt.',
  'core.mc.folder.noStart': 'Im Ordner gibt es keine .bat, .cmd oder .jar, mit der er sich starten ließe.',
  'core.mc.start.notFound':
    'Die Startdatei {file} wurde nicht gefunden. Wähle eine andere unter Einstellungen → Startdatei.',
  'core.mc.move.link':
    'Der Ordner enthält einen Link an einen anderen Ort ({path}) und lässt sich nicht zwischen Laufwerken kopieren, ohne mitzunehmen, was auf der anderen Seite liegt. Entferne ihn oder verschiebe den Serverordner auf dasselbe Laufwerk wie QubiQ.',
  'core.mc.move.busy':
    '{folder} lässt sich nicht verschieben: Etwas benutzt ihn. Schließ den Server, falls er außerhalb von QubiQ läuft, und jedes Programm oder Konsolenfenster, das etwas darin geöffnet hat, und versuche es erneut. Der Ordner ist unverändert, wo er war.',
  'core.mc.move.targetNotEmpty':
    'Der Serverordner in QubiQ enthält schon etwas, daher wird nichts darüber übernommen. Lösch diesen Server und füge ihn erneut hinzu.',
  'core.mc.move.prepareFailed':
    'Der Serverordner in QubiQ lässt sich nicht vorbereiten ({code}). Versuche es gleich noch einmal. Dein Ordner ist unverändert, wo er war.',
  'core.mc.move.moving': 'Serverordner wird verschoben',
  'core.mc.move.gone': 'Den Ordner {folder} gibt es nicht mehr.',
  'core.mc.move.copying': 'Kopieren vom anderen Laufwerk: {copied} von {total} MB',
  'core.mc.move.mismatch':
    'Die Kopie ist nicht genauso wie das Original (Dateien fehlen oder die Größen weichen ab). Es wurde nichts gelöscht: Der Ordner ist noch, wo er war.',
  'core.mc.move.removingOriginal': 'Kopie fertig. Der ursprüngliche Ordner wird gelöscht',
  'core.mc.installer.runFailed': 'Der Installer von {name} konnte nicht ausgeführt werden: {message}',
  'core.mc.installer.exitCode': 'Der Installer von {name} endete mit Code {code}.\nLetzte Zeilen:\n{tail}',
  'core.mc.installer.noOutput':
    'Der Installer von {name} ist fertig, hat aber weder eine Argfile noch ein ausführbares Jar erzeugt. Meist hat der Virenscanner das Schreiben blockiert oder der Download der Bibliotheken ist abgebrochen. Sieh in launcher.log nach und versuche es erneut.',
  'core.mc.forge.finding': 'Empfohlene Forge-Version wird gesucht',
  'core.mc.forge.downloading': 'Forge-Installer wird heruntergeladen',
  'core.mc.forge.installing': 'Forge wird installiert (das kann ein paar Minuten dauern)',
  'core.mc.forge.noLaunch':
    'Es ist nicht erkennbar, wie dieser Forge-Server gestartet wird. Vielleicht ist die Installation unvollständig: Installiere die Instanz neu.',
  'core.mc.install.noInstaller': 'Für die Distribution {distribution} gibt es keinen Installer.',
  'core.mc.neoforge.finding': 'Neueste NeoForge-Version wird gesucht',
  'core.mc.neoforge.downloading': 'NeoForge-Installer wird heruntergeladen',
  'core.mc.neoforge.installing': 'NeoForge wird installiert (das kann ein paar Minuten dauern)',
  'core.mc.neoforge.noLaunch':
    'Es ist nicht erkennbar, wie dieser NeoForge-Server gestartet wird. Vielleicht ist die Installation unvollständig: Installiere die Instanz neu.',
  'core.mc.vanilla.catalog': 'Mojang-Katalog wird abgefragt',
  'core.mc.download.server': 'Server wird heruntergeladen',
  'core.mc.paper.findingAny': 'Neuester Paper-Build wird gesucht, auch Test-Builds',
  'core.mc.paper.findingStable': 'Neuester stabiler Paper-Build wird gesucht',
  'core.mc.fabric.meta': 'Fabric-Metadaten werden abgefragt',
  'core.mc.fabric.ready': 'Fabric bereit. Der erste Start braucht eine Verbindung.',
  'core.mc.fabric.missingJar':
    'fabric-server-launch.jar fehlt. Die Installation ist unvollständig: Installiere die Instanz neu.',
  'core.mc.java.noExe':
    'Java {major} wurde heruntergeladen, aber im Paket fand sich keine java.exe. Prüfe, ob der Virenscanner das Entpacken blockiert hat.',
  'core.mc.java.unzipFailed': '{file} konnte nicht entpackt werden: {message}',
  'core.mc.diag.portTitle': 'Dieser Port ist schon belegt',
  'core.mc.diag.portDetail':
    'Ein anderes Programm (oder vielleicht ein anderer deiner Server, der schon läuft) benutzt den Port. Du kannst ihn ändern und es erneut versuchen.',
  'core.mc.diag.javaTitle': 'Diese Version braucht ein neueres Java',
  'core.mc.diag.javaDetail':
    'Der Server wurde mit einer neueren Java-Version kompiliert als der verwendeten. Wir können die richtige automatisch herunterladen.',
  'core.mc.diag.memoryTitle': 'Dem Server ist der Speicher ausgegangen',
  'core.mc.diag.memoryDetail':
    'Der aktuell zugewiesene Arbeitsspeicher reicht nicht. Ihn zu erhöhen hilft meistens, sofern dein PC Reserven hat.',
  'core.mc.diag.eulaTitle': 'Die Minecraft-EULA ist noch nicht akzeptiert',
  'core.mc.diag.eulaDetail':
    'Mojang verlangt, dass seine Bedingungen akzeptiert werden, bevor ein Server läuft. Das muss pro Server nur einmal bestätigt werden.',
  'core.mc.diag.portDetailShort': 'Ein anderes Programm benutzt denselben Port.',
  'core.mc.diag.crashTitle': 'Der Server wurde unerwartet beendet',
  'core.mc.diag.exitTail': 'Exit-Code {code}. Letzte Zeilen des Protokolls:\n{tail}',
  'core.mc.diag.exitEmpty': 'Exit-Code {code}. Im Protokoll standen keine Meldungen.',
  'core.mc.ping.timeout': 'Der Server hat nicht rechtzeitig geantwortet.',
  'core.mc.ping.closed': 'Der Server hat die Verbindung ohne Antwort geschlossen.',
  'core.mc.ping.unexpected': 'Unerwartete Antwort des Servers.',
  'core.mc.ping.incomplete': 'Unvollständige Antwort des Servers.',
  'core.mc.ping.unreadable': 'Der Server hat eine unlesbare Antwort geschickt.',
  'core.mc.check.status': 'Der Prüfdienst hat mit {status} geantwortet.',
  'core.mc.check.unreachable': 'Der Dienst war nicht erreichbar.',
  'core.mc.onlyMinecraft': 'Diese Aktion gibt es nur für Minecraft-Server.',
  'core.mc.custom.onlyCustomStart': 'Nur eigene Server wählen ihre Startdatei.',
  'core.mc.versions.none': 'Für {distribution} ist keine Version verfügbar.',
  'core.mc.fabric.noLoader': 'Fabric hat keine Loader-Version geliefert.',
  'core.mc.fabric.noInstaller': 'Fabric hat keine Installer-Version geliefert.',
  'core.mc.forge.noVersion': 'Forge veröffentlicht keine Version für Minecraft {version}.',
  'core.mc.mojang.unknown': 'Die Version {version} gibt es im Mojang-Katalog nicht.',
  'core.mc.mojang.noServer':
    'Für Version {version} gibt es keinen herunterladbaren Server. Sehr alte Versionen haben keine server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge veröffentlicht keine Version für Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'NeoForge hat für Minecraft {version} nur Testversionen (die neueste ist {latest}). Wähle eine andere Version oder erlaube beim Erstellen des Servers die Testversion.',
  'core.mc.paper.experimental':
    'Der neueste Paper-Build für {version} ist experimentell ({channel}). Wähle eine andere Version oder setze beim Erstellen des Servers den Haken für Testversionen.',
  'core.mc.paper.noDownload': 'Paper veröffentlicht für {version} keinen Server-Download.',
  'core.mc.world.nameEmpty': 'Gib der Welt einen Namen.',
  'core.mc.world.nameTooLong': 'Der Name ist zu lang (höchstens 40 Zeichen).',
  'core.mc.world.nameChars': 'Der Name darf nicht < > : " / \\ | ? * enthalten',
  'core.mc.world.nameInvalid': 'Der Name enthält ungültige Zeichen.',
  'core.mc.world.nameTrailing': 'Der Name darf nicht auf einen Punkt oder ein Leerzeichen enden.',
  'core.mc.world.nameSuffix': 'Dieses Suffix ist für Dimensionen reserviert. Wähle einen anderen Namen.',
  'core.mc.world.nameReserved': 'Diesen Namen benutzt der Server für etwas anderes. Wähle einen anderen.',
  'core.mc.world.nameWindows': 'Windows reserviert diesen Namen. Wähle einen anderen.',
  'core.mc.world.exists': 'Eine Welt namens {name} gibt es schon.',
  'core.mc.world.missing': 'Die Welt {name} gibt es nicht oder sie ist unvollständig.',
  'core.mc.world.activeDelete':
    'Die aktive Welt lässt sich nicht löschen. Aktiviere zuerst eine andere und versuche es erneut.',
  'core.mc.world.gone': 'Die Welt {name} gibt es nicht mehr.',
  'core.mc.java.checking': 'Java {major} wird geprüft',
  'core.mc.java.downloading': 'Java {major} wird heruntergeladen',
  'core.mc.java.installing': 'Java {major} wird installiert',
}
