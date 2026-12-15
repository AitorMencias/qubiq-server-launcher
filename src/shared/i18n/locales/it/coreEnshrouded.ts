import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'File della mod che vuoi installare',
  'core.en.pickMod.button': 'Installa questo',
  'core.en.pickMod.filter': 'Mod di Enshrouded (.dll, .zip)',
  'core.en.worldNameChars': 'Il nome del mondo può contenere solo lettere, numeri, spazi, punti e trattini.',
  'core.en.install.downloading': 'Download di Enshrouded da Steam (circa 8,8 GB la prima volta)',
  'core.en.missingExe': 'Manca l’eseguibile del server. Reinstallalo da Configurazione → Server.',
  'core.en.portOpenSilent':
    'Il server ha la porta aperta ma non risponde ancora. Di solito sta ancora caricando il mondo.',
  'core.en.notListed':
    'Steam non ha registrato nessun server di Enshrouded al tuo indirizzo. Se l’hai appena avviato, dagli un minuto: la registrazione la fa il server verso l’esterno e ci mette un po’. La prova vera è che entri qualcuno da un’altra rete.',
  'core.en.log.ready': 'Mondo caricato. Il server accetta già giocatori.',
  'core.en.log.difficulty': 'Difficoltà in uso: {preset}.',
  'core.en.log.saving': 'Salvataggio del mondo…',
  'core.en.log.stopping': 'Chiusura del server e salvataggio del mondo…',
  'core.en.log.joined': 'Qualcuno è entrato nel server.',
  'core.en.log.left': 'Qualcuno è uscito dal server.',
  'core.en.log.versionMismatch':
    'Qualcuno ha provato a entrare con una versione del gioco diversa da quella del server. Deve aggiornare Enshrouded su Steam, oppure bisogna aggiornare il server.',
  'core.en.log.full': 'Il server è pieno: qualcuno ha provato a entrare e non c’era posto.',
  'core.en.log.steamLost':
    'Il server ha perso la connessione con Steam. Finché non torna, nessuno da fuori lo troverà nella lista del gioco.',
  'core.en.log.modFound': 'Mod trovata: {mod}',
  'core.en.log.modLoading': 'Caricamento della mod {mod}…',
  'core.en.log.modActive': 'Mod {mod} in esecuzione.',
  'core.en.log.modMismatch':
    'La mod {mod} non è compatibile con questa versione di Enshrouded e parte di ciò che fa non funzionerà. Controlla se il suo autore ha pubblicato una versione nuova.',
  'core.en.log.loader': 'Caricatore di mod Shroudtopia in esecuzione.',
  'core.en.diag.earlyStopTitle': 'Si è fermato durante l’avvio',
  'core.en.diag.earlyStopDetail':
    'Il comando di chiusura è arrivato prima che il server finisse di caricare il mondo, quindi non ha fatto in tempo a salvare. Se l’avevi appena avviato non si perde niente; se ci si giocava da un po’, ripristina l’ultimo backup.',
  'core.en.diag.portTitle': 'La porta è già occupata',
  'core.en.diag.portDetail':
    'Un altro programma sta usando la porta del server. Cambia la porta in Configurazione → Connessione o chiudi ciò che la sta usando.',
  'core.en.diag.vcredistTitle': 'Manca un componente di Windows',
  'core.en.diag.vcredistDetail':
    'Enshrouded ha bisogno di Visual C++ Redistributable di Microsoft, e non è installato. Si scarica gratis dal sito di Microsoft; poi riavvia il server.',
  'core.en.diag.memoryTitle': 'Il computer ha esaurito la memoria',
  'core.en.diag.memoryDetail':
    'Enshrouded chiede parecchio: almeno 6 GB liberi e 12 per stare comodi. Chiudi quello che puoi —compresi altri server— e riavvialo.',
  'core.en.diag.steamTitle': 'Non è riuscito a connettersi a Steam',
  'core.en.diag.steamDetail':
    'Il server di Enshrouded deve parlare con Steam per farsi trovare. Controlla la connessione a internet e che il firewall non lo stia bloccando.',
  'core.en.diag.unknownTitle': 'Il server si è chiuso inaspettatamente',
  'core.en.diag.unknownDetail':
    'Codice di uscita {code}. Guarda le ultime righe della console per capire cos’è successo.',
  'core.en.log.saved': 'Mondo salvato.',
  'core.en.loader.noAsset':
    'L’ultima pubblicazione di Shroudtopia non ha il pacchetto con i file. Riprova più tardi.',
  'core.en.loader.unzipping': 'Decompressione del caricatore',
  'core.en.loader.badPackage':
    'Il pacchetto di Shroudtopia non ha il caricatore dove ci si aspettava. Non è stato toccato niente del server.',
  'core.en.mod.badFile':
    'Una mod di Enshrouded è un file .dll, o un .zip che lo contiene. Questo non è né l’uno né l’altro.',
  'core.en.mod.noDll':
    'Quel pacchetto non ha nessun .dll, che è ciò che carica Shroudtopia. Controlla che sia una mod per server e non altro.',
  'core.en.mod.noVersion': 'senza versione',
  'core.en.onlyEnshrouded': 'Questa operazione esiste solo per i server di Enshrouded.',
  'core.en.mod.missingOnDisk': 'Non è nella cartella del server. È stata eliminata a mano?',
  'core.en.mod.manual': 'aggiunta a mano',
  'core.en.mod.manualHelp':
    'L’hai messa tu nella cartella, non da qui. Il server la caricherà comunque, ma l’app non può disattivarla né toglierla.',
  'core.en.world.exists': 'Esiste già un mondo che si chiama {name}.',
  'core.en.world.missing': 'Il mondo {name} non esiste.',
  'core.en.world.deleteActive':
    'Non si può eliminare il mondo in cui state giocando. Passa prima a un altro.',
  'core.en.mods.removeModsFirst': 'Togli prima le mod: senza Shroudtopia nessuna verrebbe caricata.',
  'core.en.mods.installingLoader': 'Installazione di Shroudtopia, il caricatore di mod',
  'core.en.mods.checking': 'Controllo del pacchetto',
  'core.en.mods.exists': 'C’è già una mod installata che si chiama {mod}.',
  'core.en.mods.notHere': 'Quella mod non è su questo server.',
}
