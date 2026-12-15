import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': 'Il nome del mondo può contenere solo lettere, numeri, spazi, punti e trattini.',
  'core.vh.passwordInName':
    'La password non può stare nel nome del server: chiunque lo veda la conoscerebbe.',
  'core.vh.install.downloading': 'Download di Valheim da Steam (circa 2 GB la prima volta)',
  'core.vh.missingExe': 'Manca l’eseguibile del server. Reinstallalo da Configurazione → Server.',
  'core.vh.queryPortBusy':
    'La porta {query}, che Valheim usa sempre per rispondere alle richieste sul server, è occupata. È quella dopo la porta di gioco ({port}) e non si può cambiare separatamente: scegli un’altra porta di gioco in Configurazione → Connessione.',
  'core.vh.gamePortClosed': 'Il server non ha aperta la sua porta di gioco.',
  'core.vh.notListed':
    'Steam non ha registrato nessun server di Valheim al tuo indirizzo. Se non hai spuntato «Mostralo nella lista pubblica dei server di Steam», è normale: questa verifica funziona solo con i server pubblicati. La prova vera è che entri qualcuno da un’altra rete.',
  'core.vh.log.ready': 'Mondo caricato. Il server accetta già giocatori.',
  'core.vh.log.joinCode': 'Codice per entrare con il crossplay: {code}',
  'core.vh.log.joined': 'Qualcuno è entrato (Steam {id})',
  'core.vh.log.left': 'Qualcuno è uscito (Steam {id})',
  'core.vh.log.bepinex': 'Caricatore di mod BepInEx {version} in esecuzione.',
  'core.vh.log.badDifficulty':
    'Il gioco non ha capito la difficoltà scelta ({value}). Resta quella che aveva il mondo.',
  'core.vh.log.vcredist':
    'A Windows manca il componente Visual C++ di Microsoft, che a Valheim serve per il crossplay. Installalo dal sito di Microsoft e riavvia il server.',
  'core.vh.diag.vcredistTitle': 'Manca un componente di Windows',
  'core.vh.diag.vcredistDetail':
    'Valheim ha bisogno di Visual C++ Redistributable di Microsoft per il crossplay. Si scarica gratis dal sito di Microsoft; poi riavvia il server.',
  'core.vh.diag.portTitle': 'La porta è già occupata',
  'core.vh.diag.portDetail':
    'Un altro programma sta usando la porta del server, o quella successiva, che Valheim usa per le richieste. Cambia la porta in Configurazione → Connessione o chiudi ciò che la sta usando.',
  'core.vh.diag.vcredistExit':
    'Valheim ha bisogno di Visual C++ Redistributable di Microsoft per il crossplay, e non è installato. Si scarica gratis dal sito di Microsoft. Nel frattempo puoi disattivare il crossplay in Configurazione → Impostazioni.',
  'core.vh.diag.memoryTitle': 'Il computer ha esaurito la memoria',
  'core.vh.diag.memoryDetail':
    'Valheim chiede poco, ma se hai aperti altri server o il gioco stesso potrebbe non esserci spazio. Chiudi qualcosa e riavvialo.',
  'core.vh.diag.crashedTitle': 'Il server si è bloccato',
  'core.vh.diag.crashedDetail':
    'Il gioco si è chiuso per un errore interno. Se si ripete, reinstallalo da Configurazione → Server: controlla i file senza riscaricare tutto.',
  'core.vh.diag.unknownTitle': 'Il server si è chiuso inaspettatamente',
  'core.vh.diag.unknownDetail':
    'Codice di uscita {code}. Guarda le ultime righe della console per capire cos’è successo.',
  'core.vh.log.saved': 'Mondo salvato.',
  'core.vh.ts.unreachable': 'Impossibile consultare Thunderstore: {message}',
  'core.vh.ts.clientOnly':
    'Il suo autore l’ha segnata come mod client: sul server non fa niente, ogni giocatore la installa nel proprio gioco.',
  'core.vh.ts.badId': '{id} non ha la forma «Autore-Mod» che usa Thunderstore.',
  'core.vh.ts.notPackage':
    'Ciò che è stato scaricato per {mod} non sembra un pacchetto di Thunderstore: non ha il suo manifest.json. Non è stato toccato niente del server.',
  'core.vh.ts.pathTooLong':
    'La cartella di questo server è troppo in profondità nel disco per poter avere mod: il percorso arriva a {length} caratteri e Windows ne ammette solo {max}. BepInEx non si caricherebbe e il server partirebbe senza mod. Sposta la cartella dei dati dell’app in un posto più corto (Impostazioni dell’app → Cartella dei dati) e riprova.',
  'core.vh.ts.preloaderFailed':
    'BepInEx non è riuscito ad avviarsi, quindi il server ha funzionato senza mod. Quasi sempre è perché la cartella del server è troppo in profondità nel disco e i percorsi superano i 260 caratteri ammessi da Windows.',
  'core.vh.onlyValheim': 'Questa operazione esiste solo per i server di Valheim.',
  'core.vh.world.exists': 'Esiste già un mondo che si chiama {name}.',
  'core.vh.world.missing': 'Il mondo {name} non esiste.',
  'core.vh.world.deleteActive':
    'Non si può eliminare il mondo in cui state giocando. Passa prima a un altro.',
  'core.vh.mod.badId':
    'Non sembra un identificatore. Valheim usa l’ID di Steam (17 cifre), non il nome del personaggio: compare nella console quando quella persona entra.',
  'core.vh.mods.already': 'Quella mod è già su questo server.',
  'core.vh.mods.installingLoader': 'Installazione di BepInEx, il caricatore di mod',
  'core.vh.mods.notHere': 'Quella mod non è su questo server.',
  'core.vh.mods.removeModsFirst': 'Togli prima le mod: senza BepInEx nessuna verrebbe caricata.',
  'core.vh.mods.notOnDisk': 'Non è nella cartella del server.',
}
