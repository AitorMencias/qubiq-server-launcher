import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Папка сервера, которую нужно перенести',
  'core.mc.pickImport.button': 'Выбрать эту папку',
  'core.mc.pickStart.title': 'Файл, с которого запускается сервер',
  'core.mc.pickStart.button': 'Запускать с этим',
  'core.mc.pickStart.filter': 'Файл запуска (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'Сервер уже в QubiQ, но не всё в {path} удалось удалить. Это больше не нужно: удалите, когда захотите.',
  'core.mc.custom.noVersionChange':
    'У своего сервера версия не меняется из приложения: то, что лежит в его папке, определяет его модпак или установщик.',
  'core.mc.version.noServer': '{type} не публикует сервер для версии {version}.',
  'core.mc.import.incomplete':
    'Перенос этого сервера не завершился, и его папка осталась на месте. Удалите его и добавьте заново (в расширенном режиме можно также повторить через «Переустановить сервер»).',
  'core.mc.props.unknown': 'Неизвестная настройка при создании сервера: {key}',
  'core.mc.props.invalid': 'Недопустимое значение для {name}: {value}',
  'core.mc.content.unsupported': 'Этот тип сервера не поддерживает плагины и моды.',
  'core.mc.content.worldConfig': 'Настройки этого мира ({world})',
  'core.mc.content.defaultConfigs': 'Шаблон, который копируют новые миры',
  'core.mc.content.tooBigNote': 'Слишком большой, чтобы редактировать здесь',
  'core.mc.content.badPath': 'Недопустимый путь к конфигурации.',
  'core.mc.content.notContent': 'Этот файл не относится ни к плагину, ни к моду.',
  'core.mc.content.notEditable': 'Этот формат нельзя редактировать из приложения.',
  'core.mc.content.tooBig': 'Файл слишком большой, чтобы редактировать его здесь.',
  'core.mc.content.notUtf8Reason': 'файл не в UTF-8',
  'core.mc.content.notUtf8':
    'Файл сохранён не в UTF-8 и может испортиться при записи. Откройте его в текстовом редакторе.',
  'core.mc.content.changed':
    'Файл изменился с тех пор, как вы его открыли: возможно, его перезаписал сам плагин или вы правили его вручную. Откройте его заново, чтобы увидеть текущее содержимое.',
  'core.mc.content.notUtf8Short': 'Файл сохранён не в UTF-8: откройте его в текстовом редакторе.',
  'core.mc.content.roundTrip':
    'Не сохранено: результат читался не так, как оригинал. Пожалуйста, сообщите нам.',
  'core.mc.content.badFileName': 'Недопустимое имя файла.',
  'core.mc.official.missing':
    'В приложении нет {plugin}. Если это установка, переустановите её; при разработке его скачивает «npm run plugins».',
  'core.mc.official.unknown': 'Официального плагина {id} не существует.',
  'core.mc.official.incompatible': '{plugin} несовместим с этим типом сервера.',
  'core.mc.official.unsupported': 'Этот тип сервера не поддерживает плагины.',
  'core.mc.official.noConfig': 'Конфигурации {plugin} пока нет. Сначала установите его.',
  'core.mc.official.partialSave':
    'Не удалось сохранить: {labels}. В вашем {file} нет этих параметров, и в шаблоне приложения тоже, так что, возможно, плагин сменил формат. Остальное сохранено.',
  'core.mc.start.outside': 'Файл запуска должен быть внутри папки сервера.',
  'core.mc.start.badType': 'Файл запуска должен быть .bat, .cmd или .jar.',
  'core.mc.start.generated': '{file} QubiQ создаёт при каждом запуске из оригинала. Выберите оригинал.',
  'core.mc.start.missing': 'Файла запуска {file} не существует.',
  'core.mc.folder.notAbsolute': 'Путь к папке неполный.',
  'core.mc.folder.missing': 'Такой папки не существует.',
  'core.mc.folder.link': 'Эта папка — ярлык на другую. Выберите настоящую папку.',
  'core.mc.folder.notFolder': 'Это не папка.',
  'core.mc.folder.drive': 'Нельзя перенести целый диск. Выберите папку сервера.',
  'core.mc.folder.isQubiq': 'Эта папка уже принадлежит QubiQ.',
  'core.mc.folder.containsQubiq':
    'В этой папке лежат данные QubiQ. Выберите папку сервера, а не ту, что её содержит.',
  'core.mc.folder.personal':
    'Это личная или системная папка (Рабочий стол, Документы, Загрузки...). Выберите папку сервера, а не ту, в которой он лежит: она будет перемещена целиком.',
  'core.mc.folder.notMinecraft':
    'Это не похоже на сервер Minecraft: нет server.properties, eula.txt и ничего, что бы его запускало. Выберите папку, где лежит run.bat (или .jar) сервера.',
  'core.mc.folder.noStart': 'В папке нет ни .bat, ни .cmd, ни .jar, чтобы его запустить.',
  'core.mc.start.notFound':
    'Файл запуска {file} не найден. Выберите другой в разделе Настройки → Файл запуска.',
  'core.mc.move.link':
    'В папке есть ссылка на другое место ({path}), и её нельзя скопировать между дисками, не захватив то, что на другой стороне. Уберите её или переместите папку сервера на тот же диск, что и QubiQ.',
  'core.mc.move.busy':
    'Не удаётся переместить {folder}: её что-то использует. Закройте сервер, если он открыт вне QubiQ, а также любую программу или окно консоли, где открыто что-то изнутри, и попробуйте снова. Папка осталась на месте без изменений.',
  'core.mc.move.targetNotEmpty':
    'В папке сервера в QubiQ уже что-то есть, поэтому поверх ничего не переносится. Удалите этот сервер и добавьте его заново.',
  'core.mc.move.prepareFailed':
    'Не удаётся подготовить папку сервера в QubiQ ({code}). Попробуйте ещё раз через минуту. Ваша папка осталась на месте без изменений.',
  'core.mc.move.moving': 'Перемещение папки сервера',
  'core.mc.move.gone': 'Папки {folder} больше нет.',
  'core.mc.move.copying': 'Копирование с другого диска: {copied} из {total} МБ',
  'core.mc.move.mismatch':
    'Копия получилась не такой, как оригинал (не хватает файлов или размеры отличаются). Ничего не удалено: папка осталась на месте.',
  'core.mc.move.removingOriginal': 'Копирование завершено. Удаляем исходную папку',
  'core.mc.installer.runFailed': 'Не удалось запустить установщик {name}: {message}',
  'core.mc.installer.exitCode': 'Установщик {name} завершился с кодом {code}.\nПоследние строки:\n{tail}',
  'core.mc.installer.noOutput':
    'Установщик {name} завершился, но не создал ни argfile, ни исполняемый jar. Обычно это значит, что антивирус заблокировал запись или загрузка библиотек прервалась. Проверьте launcher.log и попробуйте снова.',
  'core.mc.forge.finding': 'Поиск рекомендуемой версии Forge',
  'core.mc.forge.downloading': 'Загрузка установщика Forge',
  'core.mc.forge.installing': 'Установка Forge (это может занять несколько минут)',
  'core.mc.forge.noLaunch':
    'Непонятно, как запускать этот сервер Forge. Возможно, установка не завершилась: попробуйте переустановить экземпляр.',
  'core.mc.install.noInstaller': 'Нет установщика для дистрибутива {distribution}.',
  'core.mc.neoforge.finding': 'Поиск последней версии NeoForge',
  'core.mc.neoforge.downloading': 'Загрузка установщика NeoForge',
  'core.mc.neoforge.installing': 'Установка NeoForge (это может занять несколько минут)',
  'core.mc.neoforge.noLaunch':
    'Непонятно, как запускать этот сервер NeoForge. Возможно, установка не завершилась: попробуйте переустановить экземпляр.',
  'core.mc.vanilla.catalog': 'Проверяем каталог Mojang',
  'core.mc.download.server': 'Загрузка сервера',
  'core.mc.paper.findingAny': 'Поиск последней сборки Paper, включая тестовые',
  'core.mc.paper.findingStable': 'Поиск последней стабильной сборки Paper',
  'core.mc.fabric.meta': 'Проверяем метаданные Fabric',
  'core.mc.fabric.ready': 'Fabric готов. Для первого запуска понадобится подключение.',
  'core.mc.fabric.missingJar':
    'Нет fabric-server-launch.jar. Установка не завершена: переустановите экземпляр.',
  'core.mc.java.noExe':
    'Java {major} скачана, но java.exe в пакете не найден. Проверьте, не заблокировал ли антивирус распаковку.',
  'core.mc.java.unzipFailed': 'Не удалось распаковать {file}: {message}',
  'core.mc.diag.portTitle': 'Этот порт уже занят',
  'core.mc.diag.portDetail':
    'Порт использует другая программа (или, может быть, другой ваш уже запущенный сервер). Можно сменить его и попробовать снова.',
  'core.mc.diag.javaTitle': 'Этой версии нужна более новая Java',
  'core.mc.diag.javaDetail':
    'Сервер скомпилирован под более новую версию Java, чем используемая. Мы можем автоматически скачать нужную.',
  'core.mc.diag.memoryTitle': 'Серверу не хватило памяти',
  'core.mc.diag.memoryDetail':
    'Выделенной сейчас оперативной памяти мало. Обычно помогает её увеличить, если у компьютера есть запас.',
  'core.mc.diag.eulaTitle': 'Не принято EULA Minecraft',
  'core.mc.diag.eulaDetail':
    'Mojang требует принять свои условия перед запуском сервера. Подтвердить нужно один раз для каждого сервера.',
  'core.mc.diag.portDetailShort': 'Тот же порт использует другая программа.',
  'core.mc.diag.crashTitle': 'Сервер неожиданно закрылся',
  'core.mc.diag.exitTail': 'Код выхода {code}. Последние строки журнала:\n{tail}',
  'core.mc.diag.exitEmpty': 'Код выхода {code}. В журнале не было сообщений.',
  'core.mc.ping.timeout': 'Сервер не ответил вовремя.',
  'core.mc.ping.closed': 'Сервер закрыл соединение, не ответив.',
  'core.mc.ping.unexpected': 'Неожиданный ответ сервера.',
  'core.mc.ping.incomplete': 'Неполный ответ сервера.',
  'core.mc.ping.unreadable': 'Сервер вернул нечитаемый ответ.',
  'core.mc.check.status': 'Сервис проверки ответил {status}.',
  'core.mc.check.unreachable': 'Не удалось связаться с сервисом.',
  'core.mc.onlyMinecraft': 'Эта операция есть только для серверов Minecraft.',
  'core.mc.custom.onlyCustomStart': 'Файл запуска выбирают только свои серверы.',
  'core.mc.versions.none': 'Для {distribution} нет доступных версий.',
  'core.mc.fabric.noLoader': 'Fabric не вернул ни одной версии загрузчика.',
  'core.mc.fabric.noInstaller': 'Fabric не вернул ни одной версии установщика.',
  'core.mc.forge.noVersion': 'Forge не публикует ни одной версии для Minecraft {version}.',
  'core.mc.mojang.unknown': 'Версии {version} нет в каталоге Mojang.',
  'core.mc.mojang.noServer':
    'Для версии {version} нет скачиваемого сервера. В очень старых версиях нет server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'NeoForge не публикует ни одной версии для Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'У NeoForge для Minecraft {version} есть только тестовые версии (последняя — {latest}). Выберите другую версию или разрешите тестовую при создании сервера.',
  'core.mc.paper.experimental':
    'Последняя сборка Paper для {version} экспериментальная ({channel}). Выберите другую версию или отметьте тестовую версию при создании сервера.',
  'core.mc.paper.noDownload': 'Paper не публикует сервер для скачивания для {version}.',
  'core.mc.world.nameEmpty': 'Дайте миру название.',
  'core.mc.world.nameTooLong': 'Название слишком длинное (не больше 40 символов).',
  'core.mc.world.nameChars': 'Название не может содержать < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'В названии недопустимые символы.',
  'core.mc.world.nameTrailing': 'Название не может заканчиваться точкой или пробелом.',
  'core.mc.world.nameSuffix': 'Этот суффикс зарезервирован для измерений. Выберите другое название.',
  'core.mc.world.nameReserved': 'Это название сервер использует для другого. Выберите другое.',
  'core.mc.world.nameWindows': 'Это название зарезервировано Windows. Выберите другое.',
  'core.mc.world.exists': 'Мир с названием {name} уже существует.',
  'core.mc.world.missing': 'Мира {name} не существует или он неполный.',
  'core.mc.world.activeDelete':
    'Активный мир удалить нельзя. Сначала сделайте активным другой и попробуйте снова.',
  'core.mc.world.gone': 'Мира {name} больше нет.',
  'core.mc.java.checking': 'Проверка Java {major}',
  'core.mc.java.downloading': 'Загрузка Java {major}',
  'core.mc.java.installing': 'Установка Java {major}',
}
