import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Cartella del server che vuoi portare',
  'core.mc.pickImport.button': 'Scegli questa cartella',
  'core.mc.pickStart.title': 'File con cui si avvia il server',
  'core.mc.pickStart.button': 'Avvia con questo',
  'core.mc.pickStart.filter': 'File di avvio (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'Il server è già in QubiQ, ma non è stato possibile eliminare tutto in {path}. Non serve più: eliminalo quando vuoi.',
  'core.mc.custom.noVersionChange':
    'Un server personalizzato non cambia versione dall’app: ciò che c’è nella sua cartella lo decide il suo modpack o il suo installer.',
  'core.mc.version.noServer': '{type} non pubblica un server per la versione {version}.',
  'core.mc.import.incomplete':
    'Questo server non è stato portato del tutto, e la sua cartella è ancora dov’era. Eliminalo e aggiungilo di nuovo (in modalità avanzata puoi anche riprovare con «Reinstalla server»).',
  'core.mc.props.unknown': 'Impostazione sconosciuta durante la creazione del server: {key}',
  'core.mc.props.invalid': 'Valore non valido per {name}: {value}',
  'core.mc.content.unsupported': 'Questo tipo di server non supporta plugin né mod.',
  'core.mc.content.worldConfig': 'Impostazioni di questo mondo ({world})',
  'core.mc.content.defaultConfigs': 'Modello copiato dai mondi nuovi',
  'core.mc.content.tooBigNote': 'Troppo grande per modificarlo qui',
  'core.mc.content.badPath': 'Percorso di configurazione non valido.',
  'core.mc.content.notContent': 'Quel file non è di un plugin né di una mod.',
  'core.mc.content.notEditable': 'Questo formato non si può modificare dall’app.',
  'core.mc.content.tooBig': 'Il file è troppo grande per modificarlo qui.',
  'core.mc.content.notUtf8Reason': 'il file non è in UTF-8',
  'core.mc.content.notUtf8':
    'Il file non è salvato in UTF-8 e potrebbe rovinarsi quando lo si scrive. Aprilo con un editor di testo.',
  'core.mc.content.changed':
    'Il file è cambiato da quando l’hai aperto: forse l’ha riscritto il plugin stesso o l’hai modificato a mano. Riaprilo per vedere cosa contiene ora.',
  'core.mc.content.notUtf8Short': 'Il file non è salvato in UTF-8: aprilo con un editor di testo.',
  'core.mc.content.roundTrip':
    'Non salvato: il risultato non si leggeva come l’originale. Faccelo sapere, per favore.',
  'core.mc.content.badFileName': 'Nome di file non valido.',
  'core.mc.official.missing':
    'L’app non include {plugin}. Se è un’installazione, reinstallala; in sviluppo lo scarica «npm run plugins».',
  'core.mc.official.unknown': 'Il plugin ufficiale {id} non esiste.',
  'core.mc.official.incompatible': '{plugin} non è compatibile con questo tipo di server.',
  'core.mc.official.unsupported': 'Questo tipo di server non supporta i plugin.',
  'core.mc.official.noConfig': 'Non c’è ancora una configurazione di {plugin}. Installalo prima.',
  'core.mc.official.partialSave':
    'Impossibile salvare: {labels}. Il tuo {file} non ha queste opzioni e nemmeno il modello dell’app, quindi forse il plugin ha cambiato formato. Il resto è stato salvato.',
  'core.mc.start.outside': 'Il file di avvio deve stare dentro la cartella del server.',
  'core.mc.start.badType': 'Il file di avvio deve essere un .bat, un .cmd o un .jar.',
  'core.mc.start.generated':
    '{file} lo crea QubiQ a ogni avvio a partire dall’originale. Scegli l’originale.',
  'core.mc.start.missing': 'Il file di avvio {file} non esiste.',
  'core.mc.folder.notAbsolute': 'Il percorso della cartella non è completo.',
  'core.mc.folder.missing': 'Quella cartella non esiste.',
  'core.mc.folder.link': 'Quella cartella è un collegamento a un’altra. Scegli la cartella vera.',
  'core.mc.folder.notFolder': 'Questa non è una cartella.',
  'core.mc.folder.drive': 'Non si può portare un disco intero. Scegli la cartella del server.',
  'core.mc.folder.isQubiq': 'Quella cartella è già di QubiQ.',
  'core.mc.folder.containsQubiq':
    'Quella cartella contiene i dati di QubiQ. Scegli la cartella del server, non una che la contiene.',
  'core.mc.folder.personal':
    'È una cartella personale o di sistema (Desktop, Documenti, Download...). Scegli la cartella del server, non quella che lo contiene: verrà spostata per intero.',
  'core.mc.folder.notMinecraft':
    'Non sembra un server di Minecraft: non ha server.properties, eula.txt né niente che lo avvii. Scegli la cartella dove si trova il run.bat (o il .jar) del server.',
  'core.mc.folder.noStart': 'Nella cartella non c’è nessun .bat, .cmd o .jar con cui avviarlo.',
  'core.mc.start.notFound':
    'Il file di avvio {file} non si trova. Scegline un altro in Impostazioni → File di avvio.',
  'core.mc.move.link':
    'La cartella ha un collegamento a un altro posto ({path}) e non si può copiare tra dischi senza portarsi dietro ciò che c’è dall’altra parte. Toglilo o sposta la cartella del server sullo stesso disco di QubiQ.',
  'core.mc.move.busy':
    'Impossibile spostare {folder}: qualcosa la sta usando. Chiudi il server se è aperto fuori da QubiQ, e qualsiasi programma o finestra di console che abbia qualcosa al suo interno aperto, e riprova. La cartella è ancora dov’era, senza modifiche.',
  'core.mc.move.targetNotEmpty':
    'La cartella del server in QubiQ contiene già qualcosa, quindi non si porta niente sopra. Elimina questo server e aggiungilo di nuovo.',
  'core.mc.move.prepareFailed':
    'Impossibile preparare la cartella del server in QubiQ ({code}). Riprova tra un momento. La tua cartella è ancora dov’era, senza modifiche.',
  'core.mc.move.moving': 'Spostamento della cartella del server',
  'core.mc.move.gone': 'La cartella {folder} non esiste più.',
  'core.mc.move.copying': 'Copia dall’altro disco: {copied} di {total} MB',
  'core.mc.move.mismatch':
    'La copia non è uguale all’originale (mancano file o le dimensioni non coincidono). Non è stato eliminato niente: la cartella è ancora dov’era.',
  'core.mc.move.removingOriginal': 'Copia completata. Eliminazione della cartella originale',
  'core.mc.installer.runFailed': 'Impossibile eseguire l’installer di {name}: {message}',
  'core.mc.installer.exitCode':
    'L’installer di {name} è terminato con il codice {code}.\nUltime righe:\n{tail}',
  'core.mc.installer.noOutput':
    'L’installer di {name} è terminato ma non ha generato né un argfile né un jar eseguibile. Di solito succede perché l’antivirus ha bloccato la scrittura o il download delle librerie si è interrotto. Controlla launcher.log e riprova.',
  'core.mc.forge.finding': 'Ricerca della versione consigliata di Forge',
  'core.mc.forge.downloading': 'Download dell’installer di Forge',
  'core.mc.forge.installing': 'Installazione di Forge (può richiedere qualche minuto)',
  'core.mc.forge.noLaunch':
    'Non si capisce come avviare questo server Forge. Forse l’installazione è rimasta a metà: prova a reinstallare l’istanza.',
  'core.mc.install.noInstaller': 'Non c’è un installer per la distribuzione {distribution}.',
  'core.mc.neoforge.finding': 'Ricerca dell’ultima versione di NeoForge',
  'core.mc.neoforge.downloading': 'Download dell’installer di NeoForge',
  'core.mc.neoforge.installing': 'Installazione di NeoForge (può richiedere qualche minuto)',
  'core.mc.neoforge.noLaunch':
    'Non si capisce come avviare questo server NeoForge. Forse l’installazione è rimasta a metà: prova a reinstallare l’istanza.',
  'core.mc.vanilla.catalog': 'Consultazione del catalogo di Mojang',
  'core.mc.download.server': 'Download del server',
  'core.mc.paper.findingAny': 'Ricerca dell’ultima build di Paper, comprese quelle di prova',
  'core.mc.paper.findingStable': 'Ricerca dell’ultima build stabile di Paper',
  'core.mc.fabric.meta': 'Consultazione dei metadati di Fabric',
  'core.mc.fabric.ready': 'Fabric pronto. Il primo avvio avrà bisogno di connessione.',
  'core.mc.fabric.missingJar':
    'Manca fabric-server-launch.jar. L’installazione è incompleta: reinstalla l’istanza.',
  'core.mc.java.noExe':
    'Java {major} è stato scaricato, ma nel pacchetto non c’è java.exe. Controlla che l’antivirus non abbia bloccato l’estrazione.',
  'core.mc.java.unzipFailed': 'Impossibile decomprimere {file}: {message}',
  'core.mc.diag.portTitle': 'Quella porta è già occupata',
  'core.mc.diag.portDetail':
    'Un altro programma (o forse un altro tuo server già avviato) sta usando la porta. Puoi cambiarla e riprovare.',
  'core.mc.diag.javaTitle': 'Questa versione ha bisogno di un Java più recente',
  'core.mc.diag.javaDetail':
    'Il server è stato compilato con una versione di Java più recente di quella in uso. Possiamo scaricare quella giusta automaticamente.',
  'core.mc.diag.memoryTitle': 'Il server ha esaurito la memoria',
  'core.mc.diag.memoryDetail':
    'La RAM assegnata ora non basta. Aumentarla di solito risolve, purché il tuo computer abbia margine.',
  'core.mc.diag.eulaTitle': 'Manca l’accettazione dell’EULA di Minecraft',
  'core.mc.diag.eulaDetail':
    'Mojang richiede di accettare le sue condizioni prima di eseguire un server. Basta confermarlo una volta per server.',
  'core.mc.diag.portDetailShort': 'Un altro programma sta usando la stessa porta.',
  'core.mc.diag.crashTitle': 'Il server si è chiuso inaspettatamente',
  'core.mc.diag.exitTail': 'Codice di uscita {code}. Ultime righe del registro:\n{tail}',
  'core.mc.diag.exitEmpty': 'Codice di uscita {code}. Nel registro non c’erano messaggi.',
  'core.mc.ping.timeout': 'Il server non ha risposto in tempo.',
  'core.mc.ping.closed': 'Il server ha chiuso la connessione senza rispondere.',
  'core.mc.ping.unexpected': 'Risposta inattesa dal server.',
  'core.mc.ping.incomplete': 'Risposta incompleta dal server.',
  'core.mc.ping.unreadable': 'Il server ha restituito una risposta illeggibile.',
  'core.mc.check.status': 'Il servizio di verifica ha risposto {status}.',
  'core.mc.check.unreachable': 'Impossibile contattare il servizio.',
  'core.mc.onlyMinecraft': 'Questa operazione esiste solo per i server di Minecraft.',
  'core.mc.custom.onlyCustomStart': 'Solo i server personalizzati scelgono il file di avvio.',
  'core.mc.versions.none': 'Non c’è nessuna versione disponibile per {distribution}.',
  'core.mc.fabric.noLoader': 'Fabric non ha restituito nessuna versione del loader.',
  'core.mc.fabric.noInstaller': 'Fabric non ha restituito nessuna versione dell’installer.',
  'core.mc.forge.noVersion': 'Forge non pubblica nessuna versione per Minecraft {version}.',
  'core.mc.mojang.unknown': 'La versione {version} non esiste nel catalogo di Mojang.',
  'core.mc.mojang.noServer':
    'La versione {version} non pubblica un server scaricabile. Le versioni molto vecchie non hanno server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge non pubblica nessuna versione per Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'NeoForge ha solo versioni di prova per Minecraft {version} (l’ultima è {latest}). Scegli un’altra versione o accetta la versione di prova quando crei il server.',
  'core.mc.paper.experimental':
    'L’ultima build di Paper per {version} è sperimentale ({channel}). Scegli un’altra versione o spunta la casella della versione di prova quando crei il server.',
  'core.mc.paper.noDownload': 'Paper non pubblica il download del server per {version}.',
  'core.mc.world.nameEmpty': 'Dai un nome al mondo.',
  'core.mc.world.nameTooLong': 'Il nome è troppo lungo (al massimo 40 caratteri).',
  'core.mc.world.nameChars': 'Il nome non può contenere < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'Il nome contiene caratteri non validi.',
  'core.mc.world.nameTrailing': 'Il nome non può finire con un punto o uno spazio.',
  'core.mc.world.nameSuffix': 'Quel suffisso è riservato alle dimensioni. Scegli un altro nome.',
  'core.mc.world.nameReserved': 'Quel nome lo usa il server per altro. Scegline un altro.',
  'core.mc.world.nameWindows': 'Windows riserva quel nome. Scegline un altro.',
  'core.mc.world.exists': 'Esiste già un mondo chiamato {name}.',
  'core.mc.world.missing': 'Il mondo {name} non esiste o è incompleto.',
  'core.mc.world.activeDelete': 'Non si può eliminare il mondo attivo. Attivane prima un altro e riprova.',
  'core.mc.world.gone': 'Il mondo {name} non esiste più.',
  'core.mc.java.checking': 'Verifica di Java {major}',
  'core.mc.java.downloading': 'Download di Java {major}',
  'core.mc.java.installing': 'Installazione di Java {major}',
}
