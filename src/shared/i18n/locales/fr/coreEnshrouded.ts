import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'Fichier du mod que vous voulez installer',
  'core.en.pickMod.button': 'Installer celui-ci',
  'core.en.pickMod.filter': 'Mod d’Enshrouded (.dll, .zip)',
  'core.en.worldNameChars':
    'Le nom du monde ne peut contenir que des lettres, des chiffres, des espaces, des points et des tirets.',
  'core.en.install.downloading': 'Téléchargement d’Enshrouded depuis Steam (environ 8,8 Go la première fois)',
  'core.en.missingExe': 'L’exécutable du serveur est absent. Réinstallez-le depuis Configuration → Serveur.',
  'core.en.portOpenSilent':
    'Le serveur a son port ouvert mais ne répond pas encore. En général, il charge encore le monde.',
  'core.en.notListed':
    'Steam n’a aucun serveur Enshrouded enregistré à votre adresse. Si vous venez de le démarrer, laissez-lui une minute : c’est le serveur qui s’enregistre vers l’extérieur, et cela prend un peu de temps. Le vrai test, c’est que quelqu’un d’un autre réseau se connecte.',
  'core.en.log.ready': 'Monde chargé. Le serveur accepte maintenant des joueurs.',
  'core.en.log.difficulty': 'Difficulté utilisée : {preset}.',
  'core.en.log.saving': 'Enregistrement du monde…',
  'core.en.log.stopping': 'Arrêt du serveur et enregistrement du monde…',
  'core.en.log.joined': 'Quelqu’un a rejoint le serveur.',
  'core.en.log.left': 'Quelqu’un a quitté le serveur.',
  'core.en.log.versionMismatch':
    'Quelqu’un a essayé de se connecter avec une version du jeu différente de celle du serveur. Il doit mettre à jour Enshrouded sur Steam, ou il faut mettre à jour le serveur.',
  'core.en.log.full':
    'Le serveur est plein : quelqu’un a essayé de se connecter et il n’y avait pas de place.',
  'core.en.log.steamLost':
    'Le serveur a perdu la connexion avec Steam. Tant qu’elle ne revient pas, personne de l’extérieur ne le trouvera dans la liste du jeu.',
  'core.en.log.modFound': 'Mod trouvé : {mod}',
  'core.en.log.modLoading': 'Chargement du mod {mod}…',
  'core.en.log.modActive': 'Mod {mod} en marche.',
  'core.en.log.modMismatch':
    'Le mod {mod} ne correspond pas à cette version d’Enshrouded et une partie de ce qu’il fait ne marchera pas. Vérifiez si son auteur a publié une nouvelle version.',
  'core.en.log.loader': 'Chargeur de mods Shroudtopia en marche.',
  'core.en.diag.earlyStopTitle': 'Il a été arrêté pendant le démarrage',
  'core.en.diag.earlyStopDetail':
    'L’ordre d’arrêt est arrivé avant que le serveur ait fini de charger le monde, il n’a donc pas eu le temps d’enregistrer. Si vous veniez de le démarrer, rien n’est perdu ; s’il tournait depuis un moment, restaurez la dernière sauvegarde.',
  'core.en.diag.portTitle': 'Le port est déjà utilisé',
  'core.en.diag.portDetail':
    'Un autre programme utilise le port du serveur. Changez le port dans Configuration → Connexion ou fermez ce qui l’utilise.',
  'core.en.diag.vcredistTitle': 'Il manque un composant de Windows',
  'core.en.diag.vcredistDetail':
    'Enshrouded a besoin du Visual C++ Redistributable de Microsoft, et il n’est pas installé. Il se télécharge gratuitement sur le site de Microsoft ; ensuite, redémarrez le serveur.',
  'core.en.diag.memoryTitle': 'L’ordinateur a manqué de mémoire',
  'core.en.diag.memoryDetail':
    'Enshrouded en demande pas mal : 6 Go libres au minimum et 12 pour être à l’aise. Fermez ce que vous pouvez —y compris d’autres serveurs— et redémarrez-le.',
  'core.en.diag.steamTitle': 'Impossible de se connecter à Steam',
  'core.en.diag.steamDetail':
    'Le serveur Enshrouded doit parler à Steam pour qu’on puisse le trouver. Vérifiez la connexion à internet et que le pare-feu ne le bloque pas.',
  'core.en.diag.unknownTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.en.diag.unknownDetail':
    'Code de sortie {code}. Regardez les dernières lignes de la console pour voir ce qui s’est passé.',
  'core.en.log.saved': 'Monde enregistré.',
  'core.en.loader.noAsset':
    'La dernière publication de Shroudtopia ne contient pas le paquet avec les fichiers. Réessayez plus tard.',
  'core.en.loader.unzipping': 'Décompression du chargeur',
  'core.en.loader.badPackage':
    'Le paquet de Shroudtopia n’a pas le chargeur là où on l’attendait. Rien n’a été modifié sur le serveur.',
  'core.en.mod.badFile':
    'Un mod d’Enshrouded est un fichier .dll, ou un .zip qui en contient un. Ce n’est ni l’un ni l’autre.',
  'core.en.mod.noDll':
    'Ce paquet ne contient aucun .dll, or c’est ce que charge Shroudtopia. Vérifiez que c’est un mod de serveur et pas autre chose.',
  'core.en.mod.noVersion': 'sans version',
  'core.en.onlyEnshrouded': 'Cette opération n’existe que pour les serveurs Enshrouded.',
  'core.en.mod.missingOnDisk': 'Il n’est pas dans le dossier du serveur. A-t-il été supprimé à la main ?',
  'core.en.mod.manual': 'ajouté à la main',
  'core.en.mod.manualHelp':
    'Vous l’avez mis vous-même dans le dossier, pas d’ici. Le serveur le chargera quand même, mais l’application ne peut ni le désactiver ni le retirer.',
  'core.en.world.exists': 'Il existe déjà un monde nommé {name}.',
  'core.en.world.missing': 'Le monde {name} n’existe pas.',
  'core.en.world.deleteActive':
    'Impossible de supprimer le monde dans lequel vous jouez. Passez d’abord à un autre.',
  'core.en.mods.removeModsFirst': 'Retirez d’abord les mods : sans Shroudtopia, aucun ne se chargerait.',
  'core.en.mods.installingLoader': 'Installation de Shroudtopia, le chargeur de mods',
  'core.en.mods.checking': 'Vérification du paquet',
  'core.en.mods.exists': 'Un mod nommé {mod} est déjà installé.',
  'core.en.mods.notHere': 'Ce mod n’est pas sur ce serveur.',
}
