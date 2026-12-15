import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars':
    'Le nom du monde ne peut contenir que des lettres, des chiffres, des espaces, des points et des tirets.',
  'core.vh.passwordInName':
    'Le mot de passe ne peut pas figurer dans le nom du serveur : n’importe qui le verrait.',
  'core.vh.install.downloading': 'Téléchargement de Valheim depuis Steam (environ 2 Go la première fois)',
  'core.vh.missingExe': 'L’exécutable du serveur est absent. Réinstallez-le depuis Configuration → Serveur.',
  'core.vh.queryPortBusy':
    'Le port {query}, que Valheim utilise toujours pour répondre aux requêtes sur le serveur, est pris. C’est celui qui suit le port de jeu ({port}) et il ne peut pas être changé séparément : choisissez un autre port de jeu dans Configuration → Connexion.',
  'core.vh.gamePortClosed': 'Le serveur n’a pas son port de jeu ouvert.',
  'core.vh.notListed':
    'Steam n’a aucun serveur Valheim enregistré à votre adresse. Si vous n’avez pas coché « L’afficher dans la liste publique des serveurs Steam », c’est normal : cette vérification ne marche qu’avec les serveurs publiés. Le vrai test, c’est que quelqu’un d’un autre réseau se connecte.',
  'core.vh.log.ready': 'Monde chargé. Le serveur accepte maintenant des joueurs.',
  'core.vh.log.joinCode': 'Code pour rejoindre en crossplay : {code}',
  'core.vh.log.joined': 'Quelqu’un s’est connecté (Steam {id})',
  'core.vh.log.left': 'Quelqu’un est parti (Steam {id})',
  'core.vh.log.bepinex': 'Chargeur de mods BepInEx {version} en marche.',
  'core.vh.log.badDifficulty':
    'Le jeu n’a pas compris la difficulté choisie ({value}). Il garde celle qu’avait le monde.',
  'core.vh.log.vcredist':
    'Il manque à Windows le composant Visual C++ de Microsoft, dont Valheim a besoin pour le crossplay. Installez-le depuis le site de Microsoft et redémarrez le serveur.',
  'core.vh.diag.vcredistTitle': 'Il manque un composant de Windows',
  'core.vh.diag.vcredistDetail':
    'Valheim a besoin du Visual C++ Redistributable de Microsoft pour le crossplay. Il se télécharge gratuitement sur le site de Microsoft ; ensuite, redémarrez le serveur.',
  'core.vh.diag.portTitle': 'Le port est déjà utilisé',
  'core.vh.diag.portDetail':
    'Un autre programme utilise le port du serveur, ou le suivant, que Valheim utilise pour les requêtes. Changez le port dans Configuration → Connexion ou fermez ce qui l’utilise.',
  'core.vh.diag.vcredistExit':
    'Valheim a besoin du Visual C++ Redistributable de Microsoft pour le crossplay, et il n’est pas installé. Il se télécharge gratuitement sur le site de Microsoft. En attendant, vous pouvez désactiver le crossplay dans Configuration → Réglages.',
  'core.vh.diag.memoryTitle': 'L’ordinateur a manqué de mémoire',
  'core.vh.diag.memoryDetail':
    'Valheim demande peu, mais si d’autres serveurs ou le jeu lui-même sont ouverts, il peut ne pas rester de place. Fermez quelque chose et redémarrez-le.',
  'core.vh.diag.crashedTitle': 'Le serveur a planté',
  'core.vh.diag.crashedDetail':
    'Le jeu s’est fermé à cause d’une erreur interne. Si cela se reproduit, réinstallez-le depuis Configuration → Serveur : les fichiers sont vérifiés sans tout retélécharger.',
  'core.vh.diag.unknownTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.vh.diag.unknownDetail':
    'Code de sortie {code}. Regardez les dernières lignes de la console pour voir ce qui s’est passé.',
  'core.vh.log.saved': 'Monde enregistré.',
  'core.vh.ts.unreachable': 'Impossible d’interroger Thunderstore : {message}',
  'core.vh.ts.clientOnly':
    'Son auteur l’a marqué comme mod client : il ne fait rien sur le serveur, chaque joueur l’installe dans son jeu.',
  'core.vh.ts.badId': '{id} n’a pas la forme « Auteur-Mod » qu’utilise Thunderstore.',
  'core.vh.ts.notPackage':
    'Ce qui a été téléchargé pour {mod} ne ressemble pas à un paquet Thunderstore : il n’a pas de manifest.json. Rien n’a été modifié sur le serveur.',
  'core.vh.ts.pathTooLong':
    'Le dossier de ce serveur est trop enfoui sur le disque pour accueillir des mods : le chemin atteint {length} caractères et Windows n’en accepte que {max}. BepInEx ne se chargerait pas et le serveur démarrerait sans aucun mod. Déplacez le dossier de données de l’application à un endroit plus court (Paramètres de l’application → Dossier de données) et réessayez.',
  'core.vh.ts.preloaderFailed':
    'BepInEx n’a pas réussi à démarrer, donc le serveur a tourné sans aucun mod. C’est presque toujours parce que le dossier du serveur est trop enfoui sur le disque et que les chemins dépassent les 260 caractères acceptés par Windows.',
  'core.vh.onlyValheim': 'Cette opération n’existe que pour les serveurs Valheim.',
  'core.vh.world.exists': 'Il existe déjà un monde nommé {name}.',
  'core.vh.world.missing': 'Le monde {name} n’existe pas.',
  'core.vh.world.deleteActive':
    'Impossible de supprimer le monde dans lequel vous jouez. Passez d’abord à un autre.',
  'core.vh.mod.badId':
    'Cela ne ressemble pas à un identifiant. Valheim fonctionne avec l’ID Steam (17 chiffres), pas avec le nom du personnage : il apparaît dans la console quand cette personne se connecte.',
  'core.vh.mods.already': 'Ce mod est déjà sur ce serveur.',
  'core.vh.mods.installingLoader': 'Installation de BepInEx, le chargeur de mods',
  'core.vh.mods.notHere': 'Ce mod n’est pas sur ce serveur.',
  'core.vh.mods.removeModsFirst': 'Retirez d’abord les mods : sans BepInEx, aucun ne se chargerait.',
  'core.vh.mods.notOnDisk': 'Il n’est pas dans le dossier du serveur.',
}
