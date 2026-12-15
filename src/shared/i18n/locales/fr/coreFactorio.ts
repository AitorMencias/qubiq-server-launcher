import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'Retrait de ce qu’un serveur n’affiche pas ({size} Mo)',
  'core.fa.map.generating': 'Génération de la carte',
  'core.fa.map.failed': 'Factorio n’a pas réussi à créer la carte. Consultez le journal du serveur.',
  'core.fa.log.ready': 'Serveur prêt : on peut déjà se connecter.',
  'core.fa.log.saving': 'Enregistrement de la partie…',
  'core.fa.log.badPassword': '{user} a essayé de se connecter sans le bon mot de passe.',
  'core.fa.log.authFailed': '{user} n’a pas passé la vérification de compte Factorio.',
  'core.fa.log.refused': 'La connexion de {user} a été refusée ({reason}).',
  'core.fa.log.stopping': 'Arrêt du serveur…',
  'core.fa.diag.portTitle': 'Le port est déjà utilisé',
  'core.fa.diag.portDetail':
    'Un autre programme utilise le port du serveur. Changez le port dans Configuration → Connexion ou fermez ce qui l’utilise.',
  'core.fa.diag.versionTitle': 'La partie ne correspond pas à la version installée',
  'core.fa.diag.versionDetail':
    'Une partie enregistrée avec une version plus récente ne peut pas être ouverte avec une plus ancienne. Revenez à la version que vous aviez depuis Configuration → Version.',
  'core.fa.diag.lockTitle': 'Un autre Factorio utilise déjà ce dossier',
  'core.fa.diag.lockDetail': 'Fermez le serveur en marche et redémarrez-le.',
  'core.fa.diag.missingTitle': 'Le jeu de ce serveur est absent',
  'core.fa.diag.missingDetail':
    'Le Factorio utilisé par ce serveur n’est pas là. Réinstallez-le depuis Configuration → Serveur.',
  'core.fa.diag.cleanTitle': 'Le serveur s’est arrêté',
  'core.fa.diag.cleanDetail': 'Il s’est arrêté normalement, en enregistrant la partie.',
  'core.fa.diag.unknownTitle': 'Le serveur s’est arrêté de façon inattendue',
  'core.fa.diag.unknownDetail':
    'Il s’est terminé avec le code {code}. Les dernières lignes de la console disent généralement pourquoi.',
  'core.fa.passwordShort': 'Le mot de passe doit faire au moins {min} caractères.',
  'core.fa.needSpaceAge': 'Il faut indiquer si le serveur a Space Age avant de créer la carte.',
  'core.fa.needFolder': 'Il faut indiquer de quel dossier copier Factorio.',
  'core.fa.needAccount': 'Il faut indiquer avec quel compte Steam télécharger Factorio.',
  'core.fa.unknownFolder': 'On ne sait pas de quel dossier copier Factorio.',
  'core.fa.install.copying': 'Copie de Factorio depuis l’installation que vous avez déjà',
  'core.fa.install.downloading': 'Téléchargement de Factorio depuis Steam (environ 5 Go)',
  'core.fa.install.preparing': 'Préparation du serveur',
  'core.fa.noSpaceAge':
    'Ce compte Steam n’a pas Space Age, le serveur ne peut donc pas l’utiliser. Créez le serveur sans Space Age.',
  'core.fa.install.trimming': 'Retrait de ce dont un serveur n’a pas besoin',
  'core.fa.rconSilent': 'Le serveur tourne, mais ne répond pas à la console.',
  'core.fa.notResponding': 'Ne répond pas.',
  'core.fa.log.saved': 'Partie enregistrée.',
  'core.fa.mods.noRelease': 'Le mod {mod} n’a aucune version publiée.',
  'core.fa.mods.baseIsGame': 'Le mod de base est le jeu lui-même : il ne peut pas être retiré.',
  'core.fa.login.badCredentials': 'factorio.com n’accepte pas ce nom d’utilisateur et ce mot de passe.',
  'core.fa.login.error': 'factorio.com a répondu par une erreur ({status}).',
  'core.fa.login.noToken': 'factorio.com n’a pas renvoyé de jeton.',
  'core.fa.onlyFactorio': 'Cette opération n’existe que pour les serveurs Factorio.',
  'core.fa.autosave.missing': 'La sauvegarde automatique {name} n’existe pas.',
  'core.fa.save.inUse': 'C’est la partie que joue le serveur : elle ne peut pas être supprimée.',
  'core.fa.mod.whoMissing': 'Il faut indiquer qui.',
  'core.fa.mod.notConnected': '{player} n’est pas connecté.',
  'core.fa.library.notFactorio':
    'Factorio n’est pas dans ce dossier. Il doit s’agir de celui qui contient « bin » et « data » (par exemple, ...\\steamapps\\common\\Factorio, de l’application {appId}).',
  'core.fa.defaultDescription': 'Serveur de {name}',
  'core.fa.trim.saved': '{size} Mo économisés',
}
