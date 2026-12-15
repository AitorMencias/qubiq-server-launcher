import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'Il gioco non include il preset di difficoltà {file}. Reinstalla il server da Configurazione → Server.',
  'core.pz.firstStart.exited':
    'Il server si è chiuso durante il primo avvio. Guarda il registro dell’istanza.',
  'core.pz.firstStart.timeout':
    'Il server non è riuscito ad avviarsi in dieci minuti. Prova a reinstallarlo da Configurazione → Server.',
  'core.pz.firstStart.generating': 'Generazione del mondo ({seconds} s)',
  'core.pz.firstStart.stopping': 'Salvataggio e arresto del server',
  'core.pz.adminPasswordShort':
    'La password di amministratore deve avere almeno {min} caratteri: con essa si comanda l’intera partita.',
  'core.pz.adminPasswordChars': 'La password di amministratore non può contenere spazi né virgolette.',
  'core.pz.serverPasswordShort': 'La password del server deve avere almeno {min} caratteri.',
  'core.pz.needDifficulty': 'Bisogna scegliere una difficoltà per la partita.',
  'core.pz.install.downloading': 'Download di Project Zomboid da Steam (circa 6,7 GB la prima volta)',
  'core.pz.install.firstStart': 'Primo avvio del server',
  'core.pz.install.applying': 'Applicazione di ciò che hai scelto',
  'core.pz.missingJava':
    'Manca il Java incluso nel server di Zomboid. Reinstallalo da Configurazione → Server.',
  'core.pz.rconSilent': 'Il server è in esecuzione, ma non risponde alla console.',
  'core.pz.log.joining': '{player} sta provando a entrare…',
  'core.pz.log.ready': 'Mondo caricato. Il server accetta già giocatori.',
  'core.pz.log.adminCreated': 'Creato l’account di amministratore {name}.',
  'core.pz.log.playing': '{player} sta già giocando.',
  'core.pz.log.modMissing':
    'La mod {mod} non si trova: il server andrà avanti senza. Controllala in Configurazione → Mod.',
  'core.pz.log.modLoaded': 'Mod caricata: {mod}.',
  'core.pz.log.saving': 'Salvataggio della partita…',
  'core.pz.log.stopping': 'Arresto del server…',
  'core.pz.log.upnpSearching':
    'Ricerca di un router che apra le porte da solo. L’app lo lascia spento, quindi non dovrebbe volerci molto.',
  'core.pz.log.upnpNone':
    'Il tuo router non apre le porte da solo. Se vuoi che entri gente da fuori, guarda Configurazione → Connessione.',
  'core.pz.diag.portTitle': 'La porta è già occupata',
  'core.pz.diag.portDetail':
    'Un altro programma sta usando la porta del server. Cambia la porta in Configurazione → Connessione o chiudi ciò che la sta usando.',
  'core.pz.diag.memoryTitle': 'Ha esaurito la memoria',
  'core.pz.diag.memoryDetail':
    'Zomboid chiede parecchio, e la Build 42 più della precedente. Aumentagli la memoria in Configurazione → Impostazioni, o chiudi qualcosa per fargli spazio.',
  'core.pz.diag.filesTitle': 'Manca qualcosa del gioco',
  'core.pz.diag.filesDetail':
    'Al server mancano dei file. Reinstallalo da Configurazione → Server: controlla ciò che c’è senza riscaricare tutto.',
  'core.pz.diag.cleanTitle': 'Il server si è chiuso',
  'core.pz.diag.cleanDetail': 'Si è chiuso normalmente, salvando la partita.',
  'core.pz.diag.unknownTitle': 'Il server si è chiuso inaspettatamente',
  'core.pz.diag.unknownDetail':
    'Codice di uscita {code}. Guarda le ultime righe della console per capire cos’è successo.',
  'core.pz.mods.downloading': 'Download della mod dal Workshop di Steam',
  'core.pz.mods.noModInside':
    'Ciò che è stato scaricato non contiene nessuna mod. Forse è un oggetto del Workshop che non è una mod (una mappa di immagini, una traduzione a sé) o il suo autore l’ha caricato male.',
  'core.pz.mods.placing': 'Posizionamento della mod sul server',
  'core.pz.mods.emptyItem': 'L’oggetto del Workshop era vuoto.',
  'core.pz.mods.notDownloaded': 'Non è ancora stata scaricata.',
  'core.pz.mods.wrongVersion': 'Non va bene per questa versione del gioco: è fatta per la {versions}.',
  'core.pz.mods.noVersionFolder':
    'Non ha una cartella di versione, quindi il server non la trova. È fatta alla vecchia maniera.',
  'core.pz.mods.missingDeps': 'Ha bisogno di altre mod che non ci sono: {mods}.',
  'core.pz.onlyZomboid': 'Questa operazione esiste solo per i server di Project Zomboid.',
  'core.pz.ini.notWritten':
    'Il server non ha ancora scritto la sua configurazione. Avvialo una volta e torna qui.',
  'core.pz.ini.rconPassword': 'è la password della console remota, gestita dall’app',
  'core.pz.ini.managed': 'lo gestisce l’app e lo riscrive a ogni avvio',
  'core.pz.ini.managedKey':
    '{key} lo gestisce l’app: cambialo in Configurazione, non qui, o andrà perso al prossimo avvio.',
  'core.pz.ini.notAccepted': 'Il server non ha accettato {key}: {answer}',
  'core.pz.sandbox.notWritten':
    'Il server non ha ancora scritto le regole della partita. Avvialo una volta e torna qui.',
  'core.pz.sandbox.version': 'è la versione del formato, la imposta il gioco',
  'core.pz.notConnected': '{player} non è connesso.',
  'core.pz.account.needBoth': 'Servono il nome utente e la sua password.',
  'core.pz.account.nameSpaces': 'Il nome utente non può contenere spazi.',
  'core.pz.account.passwordChars': 'La password non può contenere spazi né virgolette.',
  'core.pz.account.exists': 'Esiste già un account {name}.',
  'core.pz.account.passwordEmpty': 'La password non può restare vuota.',
  'core.pz.mods.badLink':
    'Questa non è una mod del Workshop. Incolla il suo link (quello della barra del browser) o il suo numero.',
  'core.pz.mods.already': 'Quella mod è già su questo server.',
  'core.pz.mods.otherGame': 'Quell’oggetto del Workshop è di un altro gioco, non di Project Zomboid.',
  'core.pz.mods.notHere': 'Quella mod non è su questo server.',
  'core.pz.needRunning':
    'Il server deve essere avviato: in Zomboid gli account stanno nel database del server stesso e solo lui può modificarli.',
  'core.pz.whoMissing': 'Bisogna dire a chi.',
  'core.pz.order.ban':
    'Il server non ha capito il comando di ban, quindi non ha fatto niente. Ha risposto: {answer}',
  'core.pz.order.setRole':
    'Il server non ha capito il comando per cambiare il livello di accesso, quindi non ha fatto niente. Ha risposto: {answer}',
  'core.pz.order.kick':
    'Il server non ha capito il comando di espulsione, quindi non ha fatto niente. Ha risposto: {answer}',
  'core.pz.order.addAccount':
    'Il server non ha capito il comando per creare l’account, quindi non ha fatto niente. Ha risposto: {answer}',
  'core.pz.order.setPassword':
    'Il server non ha capito il comando per cambiare la password, quindi non ha fatto niente. Ha risposto: {answer}',
  'core.pz.ini.noAnswer': 'nessuna risposta',
  'core.pz.log.saved': 'Partita salvata.',
  'core.pz.notResponding': 'Non risponde.',
}
