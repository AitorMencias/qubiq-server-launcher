import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'Rimozione di ciò che un server non disegna ({size} MB)',
  'core.fa.map.generating': 'Generazione della mappa',
  'core.fa.map.failed': 'Factorio non è riuscito a creare la mappa. Guarda il registro del server.',
  'core.fa.log.ready': 'Server pronto: si può già entrare.',
  'core.fa.log.saving': 'Salvataggio della partita…',
  'core.fa.log.badPassword': '{user} ha provato a entrare senza la password corretta.',
  'core.fa.log.authFailed': '{user} non ha superato il controllo dell’account di Factorio.',
  'core.fa.log.refused': 'La connessione di {user} è stata rifiutata ({reason}).',
  'core.fa.log.stopping': 'Arresto del server…',
  'core.fa.diag.portTitle': 'La porta è già occupata',
  'core.fa.diag.portDetail':
    'Un altro programma sta usando la porta del server. Cambia la porta in Configurazione → Connessione o chiudi ciò che la sta usando.',
  'core.fa.diag.versionTitle': 'La partita non corrisponde alla versione installata',
  'core.fa.diag.versionDetail':
    'Una partita salvata con una versione più recente non si può aprire con una più vecchia. Torna alla versione che avevi da Configurazione → Versione.',
  'core.fa.diag.lockTitle': 'C’è già un altro Factorio con questa cartella',
  'core.fa.diag.lockDetail': 'Chiudi il server in esecuzione e riavvialo.',
  'core.fa.diag.missingTitle': 'Manca il gioco di questo server',
  'core.fa.diag.missingDetail':
    'Non c’è il Factorio usato da questo server. Reinstallalo da Configurazione → Server.',
  'core.fa.diag.cleanTitle': 'Il server si è chiuso',
  'core.fa.diag.cleanDetail': 'Si è chiuso normalmente, salvando la partita.',
  'core.fa.diag.unknownTitle': 'Il server si è chiuso in modo inatteso',
  'core.fa.diag.unknownDetail':
    'È terminato con il codice {code}. Le ultime righe della console di solito spiegano perché.',
  'core.fa.passwordShort': 'La password deve avere almeno {min} caratteri.',
  'core.fa.needSpaceAge': 'Bisogna dire se il server ha Space Age prima di creare la mappa.',
  'core.fa.needFolder': 'Bisogna dire da quale cartella copiare Factorio.',
  'core.fa.needAccount': 'Bisogna dire con quale account di Steam scaricare Factorio.',
  'core.fa.unknownFolder': 'Non si sa da quale cartella copiare Factorio.',
  'core.fa.install.copying': 'Copia di Factorio dall’installazione che hai già',
  'core.fa.install.downloading': 'Download di Factorio da Steam (circa 5 GB)',
  'core.fa.install.preparing': 'Preparazione del server',
  'core.fa.noSpaceAge':
    'Questo account di Steam non ha Space Age, quindi il server non può usarlo. Crea il server senza Space Age.',
  'core.fa.install.trimming': 'Rimozione di ciò che a un server non serve',
  'core.fa.rconSilent': 'Il server è in esecuzione, ma non risponde alla console.',
  'core.fa.notResponding': 'Non risponde.',
  'core.fa.log.saved': 'Partita salvata.',
  'core.fa.mods.noRelease': 'La mod {mod} non ha nessuna versione pubblicata.',
  'core.fa.mods.baseIsGame': 'La mod base è il gioco stesso: non si può togliere.',
  'core.fa.login.badCredentials': 'factorio.com non accetta questo nome utente e questa password.',
  'core.fa.login.error': 'factorio.com ha risposto con un errore ({status}).',
  'core.fa.login.noToken': 'factorio.com non ha restituito un token.',
  'core.fa.onlyFactorio': 'Questa operazione esiste solo per i server di Factorio.',
  'core.fa.autosave.missing': 'Il salvataggio automatico {name} non esiste.',
  'core.fa.save.inUse': 'È la partita che il server sta giocando: non si può eliminare.',
  'core.fa.mod.whoMissing': 'Bisogna dire a chi.',
  'core.fa.mod.notConnected': '{player} non è connesso.',
  'core.fa.library.notFactorio':
    'In quella cartella non c’è Factorio. Deve essere quella che contiene «bin» e «data» (per esempio, ...\\steamapps\\common\\Factorio, dell’app {appId}).',
  'core.fa.defaultDescription': 'Server di {name}',
  'core.fa.trim.saved': 'Risparmiati {size} MB',
}
