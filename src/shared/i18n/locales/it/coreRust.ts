import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'La dimensione della mappa deve essere tra {min} e {max} metri.',
  'core.rust.seedRange': 'Il seed deve essere un numero tra 1 e {max}.',
  'core.rust.unknownSetting': 'Rust non ha nessuna impostazione che si chiami {key}.',
  'core.rust.install.downloading': 'Download di Rust da Steam (circa 5,5 GB la prima volta)',
  'core.rust.install.reapplyOxide': 'Reinstallazione di Oxide',
  'core.rust.missingExe': 'Manca l’eseguibile del server. Reinstallalo da Configurazione → Server.',
  'core.rust.rconPortBusy':
    'La porta {port} (TCP), che l’app usa per parlare con il server, è occupata da un altro programma. Cambia la porta del server in Configurazione → Connessione.',
  'core.rust.stopWhileGenerating':
    'Rust non risponde al comando di arresto mentre genera la mappa. Si fermerà, salvando, appena finisce: con una mappa grande, qualche minuto.',
  'core.rust.portOpenSilent':
    'Il server ha la porta aperta ma non risponde ancora. Di solito sta ancora generando la mappa.',
  'core.rust.notListed':
    'Steam non ha registrato nessun server di Rust al tuo indirizzo. Se l’hai appena avviato, dagli un minuto: la registrazione la fa il server verso l’esterno appena la mappa è pronta. La prova vera è che entri qualcuno da un’altra rete.',
  'core.rust.log.ready': 'Mappa caricata. Il server accetta già giocatori.',
  'core.rust.log.preparingMap':
    'Preparazione della mappa ({size} m, seed {seed}). Se è nuova, generarla richiede qualche minuto.',
  'core.rust.log.loadingSave': 'Recupero di ciò che è stato costruito ({count} oggetti della mappa)…',
  'core.rust.log.steamReady': 'Connesso a Steam: il server compare già nella lista del gioco.',
  'core.rust.log.saving': 'Salvataggio della mappa…',
  'core.rust.log.stopping': 'Chiusura del server…',
  'core.rust.log.rconBadPassword':
    'Qualcosa ha provato a entrare nella console remota del server con una password sbagliata.',
  'core.rust.log.oxideLoading': 'Caricamento di Oxide, il caricatore di plugin…',
  'core.rust.log.oxideCompiler': 'Oxide sta scaricando il suo compilatore (solo la prima volta).',
  'core.rust.log.pluginLoaded': 'Plugin in esecuzione: {plugin} (versione {version}).',
  'core.rust.log.pluginBroken':
    'Il plugin {plugin} non si compila con questa versione di Rust: non funzionerà. Cerca una versione nuova in Configurazione → Plugin.',
  'core.rust.diag.cleanTitle': 'Il server si è chiuso',
  'core.rust.diag.cleanDetail':
    'Si è chiuso normalmente, salvando la mappa (qualcuno ha mandato «quit» dalla console).',
  'core.rust.diag.portTitle': 'La porta è già occupata',
  'core.rust.diag.portDetail':
    'Un altro programma sta usando una delle porte del server (quella di gioco o le due successive). Cambia la porta in Configurazione → Connessione o chiudi ciò che la sta usando.',
  'core.rust.diag.memoryTitle': 'Il computer ha esaurito la memoria',
  'core.rust.diag.memoryDetail':
    'Rust è il più pesante di tutti: una mappa media usa più di 4 GB solo per avviarsi. Chiudi quello che puoi —compresi altri server— o scegli una mappa più piccola al prossimo wipe.',
  'core.rust.diag.oxideTitle': 'Oxide non è compatibile con questa versione di Rust',
  'core.rust.diag.oxideDetail':
    'Il caricatore di plugin è di un’altra versione del gioco. Guarda Configurazione → Plugin: se è uscito l’Oxide nuovo si può reinstallare, e altrimenti toglierlo riporta il server com’era arrivato da Steam.',
  'core.rust.diag.unknownTitle': 'Il server si è chiuso inaspettatamente',
  'core.rust.diag.unknownDetail':
    'Codice di uscita {code}. Guarda le ultime righe della console per capire cos’è successo.',
  'core.rust.log.saved': 'Mappa salvata.',
  'core.rust.oxide.noLatest': 'uMod non dice qual è l’ultima versione di Oxide. Riprova più tardi.',
  'core.rust.oxide.notLatestBuild':
    'Il server non è all’ultima versione di Rust, e Oxide esce solo per l’ultima. Aggiorna prima il server da Configurazione → Server.',
  'core.rust.oxide.onlyPublic':
    'Oxide si installa solo sulla versione di sempre di Rust, non sui rami di prova.',
  'core.rust.oxide.notYet':
    'Oxide per la versione di Rust di questo mese non è ancora uscito. Di solito ci vogliono alcune ore dopo la patch; nel frattempo il server funziona, ma senza plugin.',
  'core.rust.oxide.badPackage':
    'Il pacchetto di Oxide non contiene ciò che ci si aspettava. Non è stato toccato niente del server.',
  'core.rust.umod.unknownAuthor': 'autore sconosciuto',
  'core.rust.umod.notDirect': 'uMod non lo distribuisce direttamente: bisogna prenderlo dalla sua pagina.',
  'core.rust.umod.badName': '{name} non è un nome di plugin valido.',
  'core.rust.umod.unknown': 'uMod non ha nessun plugin di Rust che si chiami {name}.',
  'core.rust.umod.notDirectNamed':
    'uMod non distribuisce {name} direttamente: bisogna prenderlo dalla sua pagina.',
  'core.rust.umod.hashMismatch':
    'Il file di {name} non corrisponde a quello pubblicato da uMod. Non è stato installato.',
  'core.rust.onlyRust': 'Questa operazione esiste solo per i server di Rust.',
  'core.rust.playerGone': '{player} non è più sul server.',
  'core.rust.plugin.missingOnDisk': 'Non è nella cartella dei plugin. È stato eliminato a mano?',
  'core.rust.plugin.manualHelp':
    'L’hai messo tu nella cartella, non da uMod. Oxide lo carica comunque e si può disattivare o togliere da qui, ma l’app non sa da dove viene e non può avvisare delle versioni nuove.',
  'core.rust.oxide.waiting':
    'L’ultimo aggiornamento di Rust ha tolto Oxide e la versione per questo mese non è ancora uscita. Nel frattempo il server funziona, ma senza plugin. Ricontrolla tra qualche ora: appena esce, si reinstalla con un clic.',
  'core.rust.oxide.finding': 'Ricerca dell’Oxide per questa versione di Rust',
  'core.rust.umod.downloading': 'Download di {name} da uMod',
  'core.rust.plugin.manual': 'aggiunto a mano',
  'core.rust.wipe.inProgress': 'C’è già un wipe in corso su questo server.',
  'core.rust.wipe.restarting': 'Il server si riavvia ora per iniziare una mappa nuova.',
  'core.rust.wipe.stopping': 'Arresto del server',
  'core.rust.wipe.logStopping': 'Wipe della mappa: arresto del server.',
  'core.rust.wipe.backingUp': 'Salvataggio di un backup della mappa attuale',
  'core.rust.wipe.checkingUpdate': 'Controllo se c’è una versione nuova di Rust',
  'core.rust.wipe.logUpdating': 'Wipe della mappa: aggiornamento di Rust.',
  'core.rust.wipe.deleting': 'Cancellazione della mappa',
  'core.rust.wipe.starting': 'Avvio con la mappa nuova',
  'core.rust.wipe.scheduledStart': 'È uscita la patch del mese: inizia il wipe programmato.',
  'core.rust.wipe.scheduledFailed': 'Il wipe programmato non è riuscito: {message}',
  'core.rust.settingRange': '{name} deve essere tra {min} e {max}.',
  'core.rust.badSteamId': 'Questo non è un identificatore di Steam: sono 17 cifre che iniziano con 7656.',
  'core.rust.offlineBanNeedsId':
    'Con il server fermo si banna per identificatore di Steam: 17 cifre che iniziano con 7656.',
  'core.rust.kickNeedsRunning': 'Per espellere qualcuno il server deve essere in esecuzione.',
  'core.rust.notOnServer': 'Non è più sul server.',
  'core.rust.plugins.removeFirst': 'Togli prima i plugin: senza Oxide nessuno verrebbe caricato.',
  'core.rust.oxide.removing': 'Eliminazione dei file di Oxide',
  'core.rust.oxide.restoring': 'Ripristino dei file originali del gioco',
  'core.rust.oxide.waitingShort':
    'Oxide sta aspettando la sua versione di questo mese: finché non esce, nessun plugin verrebbe caricato.',
  'core.rust.plugins.notHere': 'Quel plugin non è su questo server.',
  'core.rust.wipe.done': {
    one: 'Wipe della mappa fatto ({count} file).',
    other: 'Wipe della mappa fatto ({count} file).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Wipe della mappa fatto ({count} file, progetti inclusi).',
    other: 'Wipe della mappa fatto ({count} file, progetti inclusi).'
  },
  'core.rust.ban.defaultReason': 'Bannato da QubiQ',
  'core.rust.wipe.updating': 'Aggiornamento di Rust',
  'core.rust.kick.defaultReason': 'Espulso',
}
