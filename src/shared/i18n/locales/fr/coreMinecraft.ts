import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Dossier du serveur que vous voulez importer',
  'core.mc.pickImport.button': 'Choisir ce dossier',
  'core.mc.pickStart.title': 'Fichier avec lequel le serveur démarre',
  'core.mc.pickStart.button': 'Démarrer avec celui-ci',
  'core.mc.pickStart.filter': 'Fichier de démarrage (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'Le serveur est maintenant dans QubiQ, mais tout ce qui se trouve dans {path} n’a pas pu être supprimé. Ce n’est plus utile : supprimez-le quand vous voulez.',
  'core.mc.custom.noVersionChange':
    'Un serveur personnalisé ne change pas de version depuis l’application : ce qu’il y a dans son dossier dépend de son modpack ou de son installateur.',
  'core.mc.version.noServer': '{type} ne publie pas de serveur pour la version {version}.',
  'core.mc.import.incomplete':
    'L’import de ce serveur ne s’est pas terminé, et son dossier est toujours à sa place. Supprimez-le et ajoutez-le à nouveau (en mode avancé, vous pouvez aussi réessayer avec « Réinstaller le serveur »).',
  'core.mc.props.unknown': 'Réglage inconnu lors de la création du serveur : {key}',
  'core.mc.props.invalid': 'Valeur non valide pour {name} : {value}',
  'core.mc.content.unsupported': 'Ce type de serveur ne prend en charge ni plugins ni mods.',
  'core.mc.content.worldConfig': 'Réglages de ce monde ({world})',
  'core.mc.content.defaultConfigs': 'Modèle copié par les nouveaux mondes',
  'core.mc.content.tooBigNote': 'Trop volumineux pour être modifié ici',
  'core.mc.content.badPath': 'Chemin de configuration non valide.',
  'core.mc.content.notContent': 'Ce fichier n’appartient ni à un plugin ni à un mod.',
  'core.mc.content.notEditable': 'Ce format ne peut pas être modifié depuis l’application.',
  'core.mc.content.tooBig': 'Le fichier est trop volumineux pour être modifié ici.',
  'core.mc.content.notUtf8Reason': 'le fichier n’est pas en UTF-8',
  'core.mc.content.notUtf8':
    'Le fichier n’est pas enregistré en UTF-8 et pourrait être abîmé à l’écriture. Ouvrez-le avec un éditeur de texte.',
  'core.mc.content.changed':
    'Le fichier a changé depuis que vous l’avez ouvert : le plugin l’a peut-être réécrit, ou vous l’avez modifié à la main. Rouvrez-le pour voir ce qu’il contient maintenant.',
  'core.mc.content.notUtf8Short':
    'Le fichier n’est pas enregistré en UTF-8 : ouvrez-le avec un éditeur de texte.',
  'core.mc.content.roundTrip':
    'Non enregistré : le résultat ne se lisait pas comme l’original. Merci de nous le signaler.',
  'core.mc.content.badFileName': 'Nom de fichier non valide.',
  'core.mc.official.missing':
    'L’application ne contient pas {plugin}. S’il s’agit d’une installation, réinstallez-la ; en développement, « npm run plugins » le télécharge.',
  'core.mc.official.unknown': 'Le plugin officiel {id} n’existe pas.',
  'core.mc.official.incompatible': '{plugin} n’est pas compatible avec ce type de serveur.',
  'core.mc.official.unsupported': 'Ce type de serveur ne prend pas en charge les plugins.',
  'core.mc.official.noConfig': 'Il n’y a pas encore de configuration de {plugin}. Installez-le d’abord.',
  'core.mc.official.partialSave':
    'Impossible d’enregistrer : {labels}. Votre {file} n’a pas ces options, et le modèle de l’application non plus : le plugin a peut-être changé de format. Le reste a bien été enregistré.',
  'core.mc.start.outside': 'Le fichier de démarrage doit se trouver dans le dossier du serveur.',
  'core.mc.start.badType': 'Le fichier de démarrage doit être un .bat, un .cmd ou un .jar.',
  'core.mc.start.generated':
    '{file} est créé par QubiQ à chaque démarrage à partir de l’original. Choisissez l’original.',
  'core.mc.start.missing': 'Le fichier de démarrage {file} n’existe pas.',
  'core.mc.folder.notAbsolute': 'Le chemin du dossier n’est pas complet.',
  'core.mc.folder.missing': 'Ce dossier n’existe pas.',
  'core.mc.folder.link': 'Ce dossier est un raccourci vers un autre. Choisissez le vrai dossier.',
  'core.mc.folder.notFolder': 'Ce n’est pas un dossier.',
  'core.mc.folder.drive': 'On ne peut pas importer un disque entier. Choisissez le dossier du serveur.',
  'core.mc.folder.isQubiq': 'Ce dossier appartient déjà à QubiQ.',
  'core.mc.folder.containsQubiq':
    'Ce dossier contient les données de QubiQ. Choisissez le dossier du serveur, pas un dossier qui les contient.',
  'core.mc.folder.personal':
    'C’est un dossier personnel ou système (Bureau, Documents, Téléchargements...). Choisissez le dossier du serveur, pas celui qui le contient : il sera déplacé en entier.',
  'core.mc.folder.notMinecraft':
    'Ça ne ressemble pas à un serveur Minecraft : il n’a ni server.properties, ni eula.txt, ni rien pour le démarrer. Choisissez le dossier où se trouve le run.bat (ou le .jar) du serveur.',
  'core.mc.folder.noStart': 'Il n’y a aucun .bat, .cmd ou .jar dans le dossier pour le démarrer.',
  'core.mc.start.notFound':
    'Le fichier de démarrage {file} est introuvable. Choisissez-en un autre dans Réglages → Fichier de démarrage.',
  'core.mc.move.link':
    'Le dossier contient un lien vers un autre endroit ({path}) et ne peut pas être copié entre disques sans emporter ce qu’il y a de l’autre côté. Supprimez-le ou déplacez le dossier du serveur sur le même disque que QubiQ.',
  'core.mc.move.busy':
    'Impossible de déplacer {folder} : quelque chose l’utilise. Fermez le serveur s’il est ouvert en dehors de QubiQ, ainsi que tout programme ou fenêtre de console qui a quelque chose d’ouvert dedans, puis réessayez. Le dossier est toujours à sa place, sans changement.',
  'core.mc.move.targetNotEmpty':
    'Le dossier du serveur dans QubiQ contient déjà des choses, donc rien n’est importé par-dessus. Supprimez ce serveur et ajoutez-le à nouveau.',
  'core.mc.move.prepareFailed':
    'Impossible de préparer le dossier du serveur dans QubiQ ({code}). Réessayez dans un instant. Votre dossier est toujours à sa place, sans changement.',
  'core.mc.move.moving': 'Déplacement du dossier du serveur',
  'core.mc.move.gone': 'Le dossier {folder} n’existe plus.',
  'core.mc.move.copying': 'Copie depuis l’autre disque : {copied} sur {total} Mo',
  'core.mc.move.mismatch':
    'La copie n’est pas identique à l’original (il manque des fichiers ou les tailles diffèrent). Rien n’a été supprimé : le dossier est toujours à sa place.',
  'core.mc.move.removingOriginal': 'Copie terminée. Suppression du dossier d’origine',
  'core.mc.installer.runFailed': 'Impossible de lancer l’installateur de {name} : {message}',
  'core.mc.installer.exitCode':
    'L’installateur de {name} s’est terminé avec le code {code}.\nDernières lignes :\n{tail}',
  'core.mc.installer.noOutput':
    'L’installateur de {name} s’est terminé sans produire ni argfile ni jar exécutable. En général, l’antivirus a bloqué l’écriture ou le téléchargement des bibliothèques a été coupé. Consultez launcher.log et réessayez.',
  'core.mc.forge.finding': 'Recherche de la version recommandée de Forge',
  'core.mc.forge.downloading': 'Téléchargement de l’installateur de Forge',
  'core.mc.forge.installing': 'Installation de Forge (cela peut prendre quelques minutes)',
  'core.mc.forge.noLaunch':
    'Impossible de savoir comment démarrer ce serveur Forge. L’installation est peut-être restée à moitié : essayez de réinstaller l’instance.',
  'core.mc.install.noInstaller': 'Il n’y a pas d’installateur pour la distribution {distribution}.',
  'core.mc.neoforge.finding': 'Recherche de la dernière version de NeoForge',
  'core.mc.neoforge.downloading': 'Téléchargement de l’installateur de NeoForge',
  'core.mc.neoforge.installing': 'Installation de NeoForge (cela peut prendre quelques minutes)',
  'core.mc.neoforge.noLaunch':
    'Impossible de savoir comment démarrer ce serveur NeoForge. L’installation est peut-être restée à moitié : essayez de réinstaller l’instance.',
  'core.mc.vanilla.catalog': 'Consultation du catalogue de Mojang',
  'core.mc.download.server': 'Téléchargement du serveur',
  'core.mc.paper.findingAny': 'Recherche du dernier build de Paper, builds de test compris',
  'core.mc.paper.findingStable': 'Recherche du dernier build stable de Paper',
  'core.mc.fabric.meta': 'Consultation des métadonnées de Fabric',
  'core.mc.fabric.ready': 'Fabric prêt. Le premier démarrage aura besoin d’une connexion.',
  'core.mc.fabric.missingJar':
    'fabric-server-launch.jar est absent. L’installation est incomplète : réinstallez l’instance.',
  'core.mc.java.noExe':
    'Java {major} a été téléchargé, mais java.exe est introuvable dans le paquet. Vérifiez que l’antivirus n’a pas bloqué l’extraction.',
  'core.mc.java.unzipFailed': 'Impossible de décompresser {file} : {message}',
  'core.mc.diag.portTitle': 'Ce port est déjà utilisé',
  'core.mc.diag.portDetail':
    'Un autre programme (ou peut-être un autre de vos serveurs déjà démarré) utilise le port. Vous pouvez le changer et réessayer.',
  'core.mc.diag.javaTitle': 'Cette version a besoin d’un Java plus récent',
  'core.mc.diag.javaDetail':
    'Le serveur a été compilé avec une version de Java plus récente que celle utilisée. Nous pouvons télécharger la bonne automatiquement.',
  'core.mc.diag.memoryTitle': 'Le serveur a manqué de mémoire',
  'core.mc.diag.memoryDetail':
    'La RAM attribuée actuellement ne suffit pas. L’augmenter règle généralement le problème, si votre ordinateur a de la marge.',
  'core.mc.diag.eulaTitle': 'Le CLUF de Minecraft n’a pas été accepté',
  'core.mc.diag.eulaDetail':
    'Mojang exige d’accepter ses conditions avant de lancer un serveur. Il suffit de le confirmer une fois par serveur.',
  'core.mc.diag.portDetailShort': 'Un autre programme utilise le même port.',
  'core.mc.diag.crashTitle': 'Le serveur s’est fermé de façon inattendue',
  'core.mc.diag.exitTail': 'Code de sortie {code}. Dernières lignes du journal :\n{tail}',
  'core.mc.diag.exitEmpty': 'Code de sortie {code}. Il n’y avait aucun message dans le journal.',
  'core.mc.ping.timeout': 'Le serveur n’a pas répondu à temps.',
  'core.mc.ping.closed': 'Le serveur a fermé la connexion sans répondre.',
  'core.mc.ping.unexpected': 'Réponse inattendue du serveur.',
  'core.mc.ping.incomplete': 'Réponse incomplète du serveur.',
  'core.mc.ping.unreadable': 'Le serveur a renvoyé une réponse illisible.',
  'core.mc.check.status': 'Le service de vérification a répondu {status}.',
  'core.mc.check.unreachable': 'Impossible de contacter le service.',
  'core.mc.onlyMinecraft': 'Cette opération n’existe que pour les serveurs Minecraft.',
  'core.mc.custom.onlyCustomStart': 'Seuls les serveurs personnalisés choisissent leur fichier de démarrage.',
  'core.mc.versions.none': 'Aucune version n’est disponible pour {distribution}.',
  'core.mc.fabric.noLoader': 'Fabric n’a renvoyé aucune version du loader.',
  'core.mc.fabric.noInstaller': 'Fabric n’a renvoyé aucune version de l’installateur.',
  'core.mc.forge.noVersion': 'Forge ne publie aucune version pour Minecraft {version}.',
  'core.mc.mojang.unknown': 'La version {version} n’existe pas dans le catalogue de Mojang.',
  'core.mc.mojang.noServer':
    'La version {version} ne publie pas de serveur téléchargeable. Les versions très anciennes n’ont pas de server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge ne publie aucune version pour Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'NeoForge n’a que des versions de test pour Minecraft {version} (la dernière est {latest}). Choisissez une autre version ou acceptez la version de test en créant le serveur.',
  'core.mc.paper.experimental':
    'Le dernier build de Paper pour {version} est expérimental ({channel}). Choisissez une autre version ou cochez la case de version de test en créant le serveur.',
  'core.mc.paper.noDownload': 'Paper ne publie pas de téléchargement de serveur pour {version}.',
  'core.mc.world.nameEmpty': 'Donnez un nom au monde.',
  'core.mc.world.nameTooLong': 'Le nom est trop long (40 caractères maximum).',
  'core.mc.world.nameChars': 'Le nom ne peut pas contenir < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'Le nom contient des caractères non valides.',
  'core.mc.world.nameTrailing': 'Le nom ne peut pas se terminer par un point ou une espace.',
  'core.mc.world.nameSuffix': 'Ce suffixe est réservé aux dimensions. Choisissez un autre nom.',
  'core.mc.world.nameReserved': 'Le serveur utilise ce nom pour autre chose. Choisissez-en un autre.',
  'core.mc.world.nameWindows': 'Windows réserve ce nom. Choisissez-en un autre.',
  'core.mc.world.exists': 'Un monde nommé {name} existe déjà.',
  'core.mc.world.missing': 'Le monde {name} n’existe pas ou est incomplet.',
  'core.mc.world.activeDelete':
    'Impossible de supprimer le monde actif. Activez-en d’abord un autre et réessayez.',
  'core.mc.world.gone': 'Le monde {name} n’existe plus.',
  'core.mc.java.checking': 'Vérification de Java {major}',
  'core.mc.java.downloading': 'Téléchargement de Java {major}',
  'core.mc.java.installing': 'Installation de Java {major}',
}
