import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'Le jeu ne contient pas le préréglage de difficulté {file}. Réinstallez le serveur depuis Configuration → Serveur.',
  'core.pz.firstStart.exited':
    'Le serveur s’est fermé pendant son premier démarrage. Consultez le journal de l’instance.',
  'core.pz.firstStart.timeout':
    'Le serveur n’a pas réussi à démarrer en dix minutes. Essayez de le réinstaller depuis Configuration → Serveur.',
  'core.pz.firstStart.generating': 'Génération du monde ({seconds} s)',
  'core.pz.firstStart.stopping': 'Enregistrement et arrêt du serveur',
  'core.pz.adminPasswordShort':
    'Le mot de passe administrateur doit faire au moins {min} caractères : il donne la main sur toute la partie.',
  'core.pz.adminPasswordChars': 'Le mot de passe administrateur ne peut contenir ni espaces ni guillemets.',
  'core.pz.serverPasswordShort': 'Le mot de passe du serveur doit faire au moins {min} caractères.',
  'core.pz.needDifficulty': 'Il faut choisir une difficulté pour la partie.',
  'core.pz.install.downloading':
    'Téléchargement de Project Zomboid depuis Steam (environ 6,7 Go la première fois)',
  'core.pz.install.firstStart': 'Premier démarrage du serveur',
  'core.pz.install.applying': 'Application de vos choix',
  'core.pz.missingJava':
    'Le Java fourni avec le serveur Zomboid est absent. Réinstallez-le depuis Configuration → Serveur.',
  'core.pz.rconSilent': 'Le serveur tourne, mais ne répond pas à la console.',
  'core.pz.log.joining': '{player} essaie de se connecter…',
  'core.pz.log.ready': 'Monde chargé. Le serveur accepte maintenant des joueurs.',
  'core.pz.log.adminCreated': 'Compte administrateur {name} créé.',
  'core.pz.log.playing': '{player} est en train de jouer.',
  'core.pz.log.modMissing':
    'Le mod {mod} est introuvable : le serveur continue sans lui. Vérifiez-le dans Configuration → Mods.',
  'core.pz.log.modLoaded': 'Mod chargé : {mod}.',
  'core.pz.log.saving': 'Enregistrement de la partie…',
  'core.pz.log.stopping': 'Arrêt du serveur…',
  'core.pz.log.upnpSearching':
    'Recherche d’un routeur qui ouvre les ports tout seul. L’application le désactive, donc cela ne devrait pas être long.',
  'core.pz.log.upnpNone':
    'Votre routeur n’ouvre pas les ports tout seul. Si vous voulez que des gens de l’extérieur se connectent, voyez Configuration → Connexion.',
  'core.pz.diag.portTitle': 'Le port est déjà utilisé',
  'core.pz.diag.portDetail':
    'Un autre programme utilise le port du serveur. Changez le port dans Configuration → Connexion ou fermez ce qui l’utilise.',
  'core.pz.diag.memoryTitle': 'Il a manqué de mémoire',
  'core.pz.diag.memoryDetail':
    'Zomboid en demande pas mal, et la Build 42 plus que la précédente. Augmentez sa mémoire dans Configuration → Réglages, ou fermez quelque chose pour lui faire de la place.',
  'core.pz.diag.filesTitle': 'Il manque une partie du jeu',
  'core.pz.diag.filesDetail':
    'Il manque des fichiers au serveur. Réinstallez-le depuis Configuration → Serveur : ce qui est là est vérifié sans tout retélécharger.',
  'core.pz.diag.cleanTitle': 'Le serveur s’est arrêté',
  'core.pz.diag.cleanDetail': 'Il s’est arrêté normalement, en enregistrant la partie.',
  'core.pz.diag.unknownTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.pz.diag.unknownDetail':
    'Code de sortie {code}. Regardez les dernières lignes de la console pour voir ce qui s’est passé.',
  'core.pz.mods.downloading': 'Téléchargement du mod depuis le Workshop Steam',
  'core.pz.mods.noModInside':
    'Ce qui a été téléchargé ne contient aucun mod. C’est peut-être un objet du Workshop qui n’est pas un mod (une carte d’images, une traduction seule) ou son auteur l’a mal envoyé.',
  'core.pz.mods.placing': 'Installation du mod sur le serveur',
  'core.pz.mods.emptyItem': 'L’objet du Workshop était vide.',
  'core.pz.mods.notDownloaded': 'Il n’est pas encore téléchargé.',
  'core.pz.mods.wrongVersion': 'Il ne convient pas à cette version du jeu : il est fait pour la {versions}.',
  'core.pz.mods.noVersionFolder':
    'Il n’a pas de dossier de version, donc le serveur ne le trouve pas. Il est fait à l’ancienne.',
  'core.pz.mods.missingDeps': 'Il a besoin d’autres mods qui manquent : {mods}.',
  'core.pz.onlyZomboid': 'Cette opération n’existe que pour les serveurs Project Zomboid.',
  'core.pz.ini.notWritten':
    'Le serveur n’a pas encore écrit sa configuration. Démarrez-le une fois et revenez ici.',
  'core.pz.ini.rconPassword': 'c’est le mot de passe de la console distante, géré par l’application',
  'core.pz.ini.managed': 'l’application le gère et le réécrit à chaque démarrage',
  'core.pz.ini.managedKey':
    '{key} est géré par l’application : changez-le dans Configuration, pas ici, sinon il sera perdu au prochain démarrage.',
  'core.pz.ini.notAccepted': 'Le serveur n’a pas accepté {key} : {answer}',
  'core.pz.sandbox.notWritten':
    'Le serveur n’a pas encore écrit les règles de la partie. Démarrez-le une fois et revenez ici.',
  'core.pz.sandbox.version': 'c’est la version du format, fixée par le jeu',
  'core.pz.notConnected': '{player} n’est pas connecté.',
  'core.pz.account.needBoth': 'Le nom d’utilisateur et son mot de passe sont nécessaires.',
  'core.pz.account.nameSpaces': 'Le nom d’utilisateur ne peut pas contenir d’espaces.',
  'core.pz.account.passwordChars': 'Le mot de passe ne peut contenir ni espaces ni guillemets.',
  'core.pz.account.exists': 'Il existe déjà un compte {name}.',
  'core.pz.account.passwordEmpty': 'Le mot de passe ne peut pas être vide.',
  'core.pz.mods.badLink':
    'Ce n’est pas un mod du Workshop. Collez son lien (celui de la barre du navigateur) ou son numéro.',
  'core.pz.mods.already': 'Ce mod est déjà sur ce serveur.',
  'core.pz.mods.otherGame': 'Cet objet du Workshop est pour un autre jeu, pas Project Zomboid.',
  'core.pz.mods.notHere': 'Ce mod n’est pas sur ce serveur.',
  'core.pz.needRunning':
    'Le serveur doit être démarré : dans Zomboid, les comptes vivent dans la base de données du serveur lui-même et lui seul peut les modifier.',
  'core.pz.whoMissing': 'Il faut indiquer qui.',
  'core.pz.order.ban':
    'Le serveur n’a pas compris l’ordre de bannissement, il n’a donc rien fait. Il a répondu : {answer}',
  'core.pz.order.setRole':
    'Le serveur n’a pas compris l’ordre de changer le niveau d’accès, il n’a donc rien fait. Il a répondu : {answer}',
  'core.pz.order.kick':
    'Le serveur n’a pas compris l’ordre d’expulsion, il n’a donc rien fait. Il a répondu : {answer}',
  'core.pz.order.addAccount':
    'Le serveur n’a pas compris l’ordre de créer le compte, il n’a donc rien fait. Il a répondu : {answer}',
  'core.pz.order.setPassword':
    'Le serveur n’a pas compris l’ordre de changer le mot de passe, il n’a donc rien fait. Il a répondu : {answer}',
  'core.pz.ini.noAnswer': 'pas de réponse',
  'core.pz.log.saved': 'Partie enregistrée.',
  'core.pz.notResponding': 'Ne répond pas.',
}
