import type { coreSatisfactory as source } from '../es/coreSatisfactory'
import type { Translation } from '../../types'

export const coreSatisfactory: Translation<typeof source> = {
  'core.sf.runFirst.listSessions': 'Vous devez démarrer le serveur pour voir les parties.',
  'core.sf.runFirst.createGame': 'Vous devez démarrer le serveur pour créer une partie.',
  'core.sf.runFirst.loadSave': 'Vous devez démarrer le serveur pour charger une partie.',
  'core.sf.runFirst.saveNow': 'Vous devez démarrer le serveur pour enregistrer la partie.',
  'core.sf.runFirst.deleteSave': 'Vous devez démarrer le serveur pour supprimer une sauvegarde.',
  'core.sf.runFirst.deleteSession': 'Vous devez démarrer le serveur pour supprimer une partie.',
  'core.sf.runFirst.getOptions': 'Vous devez démarrer le serveur pour voir les réglages.',
  'core.sf.runFirst.setOptions': 'Vous devez démarrer le serveur pour changer les réglages.',
  'core.sf.runFirst.getGameRules': 'Vous devez démarrer le serveur pour voir les règles de la partie.',
  'core.sf.runFirst.setGameRules': 'Vous devez démarrer le serveur pour changer les règles de la partie.',
  'core.sf.runFirst.setClientPassword':
    'Vous devez démarrer le serveur pour changer le mot de passe des joueurs.',
  'core.sf.onlySatisfactory': 'Cette opération n’existe que pour les serveurs Satisfactory.',
  'core.sf.session.needsName': 'La partie a besoin d’un nom.',
  'core.sf.session.deleteLoaded':
    'C’est la partie chargée. Chargez-en une autre avant de la supprimer, pour ne pas vous retrouver sans aucune.',
  'core.sf.mods.already': 'Ce mod est déjà sur ce serveur.',
  'core.sf.mods.installingLoader': 'Installation de SML, le chargeur de mods',
  'core.sf.mods.notHere': 'Ce mod n’est pas sur ce serveur.',
  'core.sf.mods.noLoaderVersion': 'Aucune version de SML ne peut être installée.',
  'core.sf.mods.noServerAnymore': '{mod} ne publie plus de version pour serveur.',
  'core.sf.mods.removeModsFirst': 'Retirez d’abord les mods : sans SML, aucun ne se chargerait.',
  'core.sf.mods.notOnDisk': 'Il n’est pas dans le dossier du serveur.',
  'core.sf.portBusy':
    'Le port {port} est déjà pris par un autre programme. Changez-le dans Configuration → Connexion, ou fermez ce qui l’utilise.',
  'core.sf.reliablePortBusy':
    'Le port {port}, que Satisfactory utilise toujours pour sa messagerie, est pris. Vous avez presque certainement un autre serveur Satisfactory en marche : il ne peut y en avoir qu’un à la fois, car ce port ne peut pas être changé. Arrêtez l’autre et réessayez.',
  'core.sf.exitedOnStart': 'Le serveur s’est fermé au démarrage (code {code}).',
  'core.sf.noAnswer': 'Le serveur n’a jamais répondu. Consultez le journal de la console.',
  'core.sf.passwordShort': 'Le mot de passe administrateur doit faire au moins 4 caractères.',
  'core.sf.install.downloading':
    'Téléchargement de Satisfactory depuis Steam (environ 15 Go la première fois)',
  'core.sf.install.firstStart': 'Premier démarrage du serveur',
  'core.sf.install.claiming': 'Attribution d’un nom et d’un mot de passe au serveur',
  'core.sf.install.creatingSession': 'Création de la partie {session}',
  'core.sf.missingExe': 'L’exécutable du serveur est absent. Réinstallez-le depuis Configuration → Serveur.',
  'core.sf.notResponding': 'Le serveur ne répond pas.',
  'core.sf.noSession': 'Le serveur est démarré mais sans partie chargée.',
  'core.sf.sessionNotLoaded': 'La partie n’a pas fini de se charger.',
  'core.sf.log.joined': '{player} a rejoint la partie',
  'core.sf.log.directIp':
    'Quelqu’un a essayé de se connecter directement par IP et le jeu l’a refusé. Il faut ajouter le serveur depuis Satisfactory : Gestionnaire de serveurs → Ajouter un serveur, avec l’adresse donnée par l’application.',
  'core.sf.log.stopping': 'Arrêt du serveur à la demande de l’application…',
  'core.sf.log.apiReady': 'Panneau du serveur prêt. Chargement de la partie…',
  'core.sf.log.sml': 'Chargeur de mods SML {version} en marche.',
  'core.sf.log.modLoaded': 'Mod chargé : {mod} {version}',
  'core.sf.diag.portTitle': 'Le port est déjà utilisé',
  'core.sf.diag.portDetail':
    'Un autre programme utilise ce port, ou un autre serveur Satisfactory est en marche (il ne peut y en avoir qu’un : le port 8888 de la messagerie du jeu est toujours le même). Changez le port dans Configuration → Connexion ou arrêtez l’autre serveur.',
  'core.sf.diag.crashedTitle': 'Le serveur a planté',
  'core.sf.diag.crashedDetail':
    'Le jeu s’est fermé à cause d’une erreur interne. Si cela se reproduit, essayez de le réinstaller depuis Configuration → Serveur : les fichiers sont vérifiés sans tout retélécharger.',
  'core.sf.diag.memoryTitle': 'L’ordinateur a manqué de mémoire',
  'core.sf.diag.memoryDetail':
    'Satisfactory demande 8 Go libres, et 16 pour les grosses parties ou plus de quatre joueurs. Fermez d’autres programmes (ou le jeu, s’il est ouvert sur ce même ordinateur) et redémarrez-le.',
  'core.sf.diag.unknownTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.sf.diag.unknownDetail':
    'Code de sortie {code}. Regardez les dernières lignes de la console pour voir ce qui s’est passé.',
  'core.sf.api.claimed': 'Ce serveur est déjà revendiqué : le mot de passe administrateur est nécessaire.',
  'core.sf.api.wrongPassword': 'Ce n’est pas le mot de passe administrateur de ce serveur.',
  'core.sf.api.noPermission': 'L’application n’a pas assez de droits sur ce serveur.',
  'core.sf.api.expired': 'La session avec le serveur a expiré. La connexion se refera toute seule.',
  'core.sf.api.notClaimed': 'Le serveur n’est pas encore revendiqué.',
  'core.sf.api.sessionRunning': 'Une partie est en cours sur le serveur.',
  'core.sf.api.timeout': 'Le serveur n’a pas répondu à temps.',
  'core.sf.api.unreadable': 'Le serveur a répondu quelque chose d’incompréhensible ({status}).',
  'core.sf.ficsit.error': 'ficsit.app a répondu par une erreur ({status}).',
  'core.sf.ficsit.empty': 'ficsit.app n’a rien renvoyé.',
  'core.sf.ficsit.unreachable': 'Impossible d’interroger ficsit.app : {message}',
  'core.sf.ficsit.anonymous': 'anonyme',
  'core.sf.ficsit.clientOnly':
    'Il ne publie qu’une version pour le jeu, pas pour les serveurs : c’est un mod client que chaque joueur installe chez lui.',
  'core.sf.ficsit.noVersion': 'Le mod {mod} n’a aucune version publiée qui puisse être installée.',
  'core.sf.ficsit.noServerVersion':
    '{mod} ne publie pas de version pour serveur dédié : c’est un mod client que chaque joueur installe chez lui.',
  'core.sf.ficsit.noDedicated': '{mod} n’a pas de version pour serveur dédié.',
  'core.sf.log.sessionLoaded': 'Partie chargée.',
}
