import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'La taille de la carte doit être comprise entre {min} et {max} mètres.',
  'core.rust.seedRange': 'La graine doit être un nombre entre 1 et {max}.',
  'core.rust.unknownSetting': 'Rust n’a aucun réglage nommé {key}.',
  'core.rust.install.downloading': 'Téléchargement de Rust depuis Steam (environ 5,5 Go la première fois)',
  'core.rust.install.reapplyOxide': 'Remise en place d’Oxide',
  'core.rust.missingExe':
    'L’exécutable du serveur est absent. Réinstallez-le depuis Configuration → Serveur.',
  'core.rust.rconPortBusy':
    'Le port {port} (TCP), que l’application utilise pour parler au serveur, est pris par un autre programme. Changez le port du serveur dans Configuration → Connexion.',
  'core.rust.stopWhileGenerating':
    'Rust ignore l’ordre d’arrêt pendant qu’il génère la carte. Il s’arrêtera, en enregistrant, dès qu’il aura fini : avec une grande carte, quelques minutes.',
  'core.rust.portOpenSilent':
    'Le serveur a son port ouvert mais ne répond pas encore. En général, il génère encore la carte.',
  'core.rust.notListed':
    'Steam n’a aucun serveur Rust enregistré à votre adresse. Si vous venez de le démarrer, laissez-lui une minute : le serveur s’enregistre vers l’extérieur dès que la carte est prête. Le vrai test, c’est que quelqu’un d’un autre réseau se connecte.',
  'core.rust.log.ready': 'Carte chargée. Le serveur accepte maintenant des joueurs.',
  'core.rust.log.preparingMap':
    'Préparation de la carte ({size} m, graine {seed}). Si elle est nouvelle, la générer prend quelques minutes.',
  'core.rust.log.loadingSave': 'Récupération des constructions ({count} objets de la carte)…',
  'core.rust.log.steamReady': 'Connecté à Steam : le serveur apparaît maintenant dans la liste du jeu.',
  'core.rust.log.saving': 'Enregistrement de la carte…',
  'core.rust.log.stopping': 'Arrêt du serveur…',
  'core.rust.log.rconBadPassword':
    'Quelque chose a essayé d’entrer dans la console distante du serveur avec un mauvais mot de passe.',
  'core.rust.log.oxideLoading': 'Chargement d’Oxide, le chargeur de plugins…',
  'core.rust.log.oxideCompiler': 'Oxide télécharge son compilateur (seulement la première fois).',
  'core.rust.log.pluginLoaded': 'Plugin en marche : {plugin} (version {version}).',
  'core.rust.log.pluginBroken':
    'Le plugin {plugin} ne compile pas avec cette version de Rust : il ne fonctionnera pas. Cherchez une nouvelle version dans Configuration → Plugins.',
  'core.rust.diag.cleanTitle': 'Le serveur s’est arrêté',
  'core.rust.diag.cleanDetail':
    'Il s’est arrêté normalement, en enregistrant la carte (quelqu’un a envoyé « quit » par la console).',
  'core.rust.diag.portTitle': 'Le port est déjà utilisé',
  'core.rust.diag.portDetail':
    'Un autre programme utilise l’un des ports du serveur (celui du jeu ou les deux suivants). Changez le port dans Configuration → Connexion ou fermez ce qui l’utilise.',
  'core.rust.diag.memoryTitle': 'L’ordinateur a manqué de mémoire',
  'core.rust.diag.memoryDetail':
    'Rust est le plus lourd de tous : une carte moyenne utilise plus de 4 Go rien que pour démarrer. Fermez ce que vous pouvez —y compris d’autres serveurs— ou choisissez une carte plus petite au prochain wipe.',
  'core.rust.diag.oxideTitle': 'Oxide ne correspond pas à cette version de Rust',
  'core.rust.diag.oxideDetail':
    'Le chargeur de plugins vient d’une autre version du jeu. Voyez Configuration → Plugins : si le nouvel Oxide est sorti, on peut le remettre, sinon le retirer rend le serveur tel qu’il est venu de Steam.',
  'core.rust.diag.unknownTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.rust.diag.unknownDetail':
    'Code de sortie {code}. Regardez les dernières lignes de la console pour voir ce qui s’est passé.',
  'core.rust.log.saved': 'Carte enregistrée.',
  'core.rust.oxide.noLatest':
    'uMod n’indique pas quelle est la dernière version d’Oxide. Réessayez plus tard.',
  'core.rust.oxide.notLatestBuild':
    'Le serveur n’est pas sur la dernière version de Rust, et Oxide ne sort que pour la dernière. Mettez d’abord le serveur à jour depuis Configuration → Serveur.',
  'core.rust.oxide.onlyPublic':
    'Oxide ne s’installe que sur la version habituelle de Rust, pas sur les branches de test.',
  'core.rust.oxide.notYet':
    'Oxide n’est pas encore sorti pour la version de Rust de ce mois-ci. Cela prend généralement quelques heures après le patch ; en attendant, le serveur fonctionne, mais sans plugins.',
  'core.rust.oxide.badPackage':
    'Le paquet d’Oxide ne contient pas ce qui était attendu. Rien n’a été modifié sur le serveur.',
  'core.rust.umod.unknownAuthor': 'auteur inconnu',
  'core.rust.umod.notDirect': 'uMod ne le distribue pas directement : il faut le récupérer sur sa page.',
  'core.rust.umod.badName': '{name} n’est pas un nom de plugin valide.',
  'core.rust.umod.unknown': 'uMod n’a aucun plugin Rust nommé {name}.',
  'core.rust.umod.notDirectNamed':
    'uMod ne distribue pas {name} directement : il faut le récupérer sur sa page.',
  'core.rust.umod.hashMismatch':
    'Le fichier de {name} ne correspond pas à celui que publie uMod. Il n’a pas été installé.',
  'core.rust.onlyRust': 'Cette opération n’existe que pour les serveurs Rust.',
  'core.rust.playerGone': '{player} n’est plus sur le serveur.',
  'core.rust.plugin.missingOnDisk':
    'Il n’est pas dans le dossier des plugins. A-t-il été supprimé à la main ?',
  'core.rust.plugin.manualHelp':
    'Vous l’avez mis vous-même dans le dossier, pas depuis uMod. Oxide le charge quand même et on peut le désactiver ou le retirer d’ici, mais l’application ne sait pas d’où il vient et ne peut pas prévenir des nouvelles versions.',
  'core.rust.oxide.waiting':
    'La dernière mise à jour de Rust a retiré Oxide et la version de ce mois-ci n’est pas encore sortie. En attendant, le serveur fonctionne, mais sans plugins. Revenez voir dans quelques heures : dès qu’elle sort, elle se remet en un clic.',
  'core.rust.oxide.finding': 'Recherche de l’Oxide de cette version de Rust',
  'core.rust.umod.downloading': 'Téléchargement de {name} depuis uMod',
  'core.rust.plugin.manual': 'ajouté à la main',
  'core.rust.wipe.inProgress': 'Un wipe est déjà en cours sur ce serveur.',
  'core.rust.wipe.restarting': 'Le serveur redémarre maintenant pour commencer une nouvelle carte.',
  'core.rust.wipe.stopping': 'Arrêt du serveur',
  'core.rust.wipe.logStopping': 'Wipe de la carte : arrêt du serveur.',
  'core.rust.wipe.backingUp': 'Sauvegarde de la carte actuelle',
  'core.rust.wipe.checkingUpdate': 'Vérification d’une nouvelle version de Rust',
  'core.rust.wipe.logUpdating': 'Wipe de la carte : mise à jour de Rust.',
  'core.rust.wipe.deleting': 'Effacement de la carte',
  'core.rust.wipe.starting': 'Démarrage avec la nouvelle carte',
  'core.rust.wipe.scheduledStart': 'Le patch du mois est sorti : le wipe programmé commence.',
  'core.rust.wipe.scheduledFailed': 'Le wipe programmé a échoué : {message}',
  'core.rust.settingRange': '{name} doit être compris entre {min} et {max}.',
  'core.rust.badSteamId': 'Ce n’est pas un identifiant Steam : ce sont 17 chiffres qui commencent par 7656.',
  'core.rust.offlineBanNeedsId':
    'Serveur arrêté, on bannit par identifiant Steam : 17 chiffres qui commencent par 7656.',
  'core.rust.kickNeedsRunning': 'Pour expulser quelqu’un, le serveur doit être en marche.',
  'core.rust.notOnServer': 'Il n’est plus sur le serveur.',
  'core.rust.plugins.removeFirst': 'Retirez d’abord les plugins : sans Oxide, aucun ne se chargerait.',
  'core.rust.oxide.removing': 'Suppression des fichiers d’Oxide',
  'core.rust.oxide.restoring': 'Remise en place des fichiers d’origine du jeu',
  'core.rust.oxide.waitingShort':
    'Oxide attend sa version de ce mois-ci : tant qu’elle n’est pas sortie, aucun plugin ne se chargerait.',
  'core.rust.plugins.notHere': 'Ce plugin n’est pas sur ce serveur.',
  'core.rust.wipe.done': {
    one: 'Wipe de la carte terminé ({count} fichier).',
    other: 'Wipe de la carte terminé ({count} fichiers).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Wipe de la carte terminé ({count} fichier, plans compris).',
    other: 'Wipe de la carte terminé ({count} fichiers, plans compris).'
  },
  'core.rust.ban.defaultReason': 'Banni depuis QubiQ',
  'core.rust.wipe.updating': 'Mise à jour de Rust',
  'core.rust.kick.defaultReason': 'Expulsé',
}
