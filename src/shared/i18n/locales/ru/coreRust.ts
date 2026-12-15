import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'Размер карты должен быть от {min} до {max} метров.',
  'core.rust.seedRange': 'Сид должен быть числом от 1 до {max}.',
  'core.rust.unknownSetting': 'В Rust нет настройки с названием {key}.',
  'core.rust.install.downloading': 'Загрузка Rust из Steam (около 5,5 ГБ в первый раз)',
  'core.rust.install.reapplyOxide': 'Возвращаем Oxide',
  'core.rust.missingExe':
    'Нет исполняемого файла сервера. Переустановите его в разделе Конфигурация → Сервер.',
  'core.rust.rconPortBusy':
    'Порт {port} (TCP), через который приложение общается с сервером, занят другой программой. Смените порт сервера в разделе Конфигурация → Подключение.',
  'core.rust.stopWhileGenerating':
    'Пока Rust генерирует карту, он не реагирует на команду остановки. Он остановится с сохранением, как только закончит: с большой картой — через несколько минут.',
  'core.rust.portOpenSilent':
    'У сервера открыт порт, но он ещё не отвечает. Обычно это значит, что карта ещё генерируется.',
  'core.rust.notListed':
    'В Steam по вашему адресу не зарегистрирован ни один сервер Rust. Если вы только что его запустили, подождите минуту: сервер регистрируется сам, как только готова карта. Настоящая проверка — чтобы зашёл кто-то из другой сети.',
  'core.rust.log.ready': 'Карта загружена. Сервер уже принимает игроков.',
  'core.rust.log.preparingMap':
    'Подготовка карты ({size} м, сид {seed}). Если она новая, генерация займёт несколько минут.',
  'core.rust.log.loadingSave': 'Восстанавливаем постройки ({count} объектов карты)…',
  'core.rust.log.steamReady': 'Подключено к Steam: сервер уже виден в списке игры.',
  'core.rust.log.saving': 'Сохраняем карту…',
  'core.rust.log.stopping': 'Закрываем сервер…',
  'core.rust.log.rconBadPassword': 'Кто-то пытался войти в удалённую консоль сервера с неверным паролем.',
  'core.rust.log.oxideLoading': 'Загрузка Oxide, загрузчика плагинов…',
  'core.rust.log.oxideCompiler': 'Oxide скачивает свой компилятор (только в первый раз).',
  'core.rust.log.pluginLoaded': 'Плагин работает: {plugin} (версия {version}).',
  'core.rust.log.pluginBroken':
    'Плагин {plugin} не компилируется с этой версией Rust: он не будет работать. Поищите новую версию в разделе Конфигурация → Плагины.',
  'core.rust.diag.cleanTitle': 'Сервер закрылся',
  'core.rust.diag.cleanDetail':
    'Он закрылся нормально, сохранив карту (кто-то отправил «quit» через консоль).',
  'core.rust.diag.portTitle': 'Порт уже занят',
  'core.rust.diag.portDetail':
    'Другая программа использует один из портов сервера (игровой или два следующих). Смените порт в разделе Конфигурация → Подключение или закройте то, что его использует.',
  'core.rust.diag.memoryTitle': 'Компьютеру не хватило памяти',
  'core.rust.diag.memoryDetail':
    'Rust — самый тяжёлый из всех: средняя карта использует больше 4 ГБ только на запуск. Закройте всё, что можно, включая другие серверы, или выберите карту поменьше при следующем вайпе.',
  'core.rust.diag.oxideTitle': 'Oxide не подходит к этой версии Rust',
  'core.rust.diag.oxideDetail':
    'Загрузчик плагинов от другой версии игры. Загляните в раздел Конфигурация → Плагины: если новый Oxide уже вышел, его можно вернуть, а если нет, удаление вернёт сервер к тому виду, в каком он пришёл из Steam.',
  'core.rust.diag.unknownTitle': 'Сервер неожиданно закрылся',
  'core.rust.diag.unknownDetail':
    'Код выхода {code}. Посмотрите последние строки консоли, чтобы понять, что случилось.',
  'core.rust.log.saved': 'Карта сохранена.',
  'core.rust.oxide.noLatest': 'uMod не сообщает, какая версия Oxide последняя. Попробуйте позже.',
  'core.rust.oxide.notLatestBuild':
    'На сервере не последняя версия Rust, а Oxide выходит только для последней. Сначала обновите сервер в разделе Конфигурация → Сервер.',
  'core.rust.oxide.onlyPublic': 'Oxide ставится только на обычную версию Rust, а не на тестовые ветки.',
  'core.rust.oxide.notYet':
    'Oxide для версии Rust этого месяца ещё не вышел. Обычно это занимает несколько часов после патча; пока сервер работает, но без плагинов.',
  'core.rust.oxide.badPackage': 'В пакете Oxide нет ожидаемого содержимого. На сервере ничего не тронуто.',
  'core.rust.umod.unknownAuthor': 'автор неизвестен',
  'core.rust.umod.notDirect': 'uMod не раздаёт его напрямую: его нужно получить на его странице.',
  'core.rust.umod.badName': '{name} — недопустимое имя плагина.',
  'core.rust.umod.unknown': 'В uMod нет плагина для Rust с названием {name}.',
  'core.rust.umod.notDirectNamed': 'uMod не раздаёт {name} напрямую: его нужно получить на его странице.',
  'core.rust.umod.hashMismatch': 'Файл {name} не совпадает с опубликованным в uMod. Установка отменена.',
  'core.rust.onlyRust': 'Эта операция есть только для серверов Rust.',
  'core.rust.playerGone': '{player} уже нет на сервере.',
  'core.rust.plugin.missingOnDisk': 'Его нет в папке плагинов. Его удалили вручную?',
  'core.rust.plugin.manualHelp':
    'Вы положили его в папку сами, а не через uMod. Oxide всё равно его загружает, и его можно выключить или удалить отсюда, но приложение не знает, откуда он, и не может сообщать о новых версиях.',
  'core.rust.oxide.waiting':
    'Последнее обновление Rust удалило Oxide, а версия для этого месяца ещё не вышла. Пока сервер работает, но без плагинов. Загляните через несколько часов: как только она выйдет, её можно поставить одной кнопкой.',
  'core.rust.oxide.finding': 'Ищем Oxide для этой версии Rust',
  'core.rust.umod.downloading': 'Загрузка {name} из uMod',
  'core.rust.plugin.manual': 'добавлен вручную',
  'core.rust.wipe.inProgress': 'На этом сервере уже идёт вайп.',
  'core.rust.wipe.restarting': 'Сервер сейчас перезапустится, чтобы начать новую карту.',
  'core.rust.wipe.stopping': 'Останавливаем сервер',
  'core.rust.wipe.logStopping': 'Вайп карты: останавливаем сервер.',
  'core.rust.wipe.backingUp': 'Сохраняем копию текущей карты',
  'core.rust.wipe.checkingUpdate': 'Проверяем, есть ли новая версия Rust',
  'core.rust.wipe.logUpdating': 'Вайп карты: обновляем Rust.',
  'core.rust.wipe.deleting': 'Удаляем карту',
  'core.rust.wipe.starting': 'Запуск с новой картой',
  'core.rust.wipe.scheduledStart': 'Вышел патч этого месяца: начинается запланированный вайп.',
  'core.rust.wipe.scheduledFailed': 'Запланированный вайп не удался: {message}',
  'core.rust.settingRange': '{name}: значение должно быть от {min} до {max}.',
  'core.rust.badSteamId': 'Это не идентификатор Steam: это 17 цифр, начинающихся с 7656.',
  'core.rust.offlineBanNeedsId':
    'Когда сервер остановлен, бан выдаётся по идентификатору Steam: 17 цифр, начинающихся с 7656.',
  'core.rust.kickNeedsRunning': 'Чтобы выгнать кого-то, сервер должен работать.',
  'core.rust.notOnServer': 'Его уже нет на сервере.',
  'core.rust.plugins.removeFirst': 'Сначала удалите плагины: без Oxide ни один из них не загрузится.',
  'core.rust.oxide.removing': 'Удаляем файлы Oxide',
  'core.rust.oxide.restoring': 'Возвращаем оригинальные файлы игры',
  'core.rust.oxide.waitingShort':
    'Oxide ждёт своей версии для этого месяца: пока она не выйдет, ни один плагин не загрузится.',
  'core.rust.plugins.notHere': 'Этого плагина нет на сервере.',
  'core.rust.wipe.done': {
    one: 'Вайп карты выполнен ({count} файл).',
    few: 'Вайп карты выполнен ({count} файла).',
    many: 'Вайп карты выполнен ({count} файлов).',
    other: 'Вайп карты выполнен ({count} файла).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Вайп карты выполнен ({count} файл, включая чертежи).',
    few: 'Вайп карты выполнен ({count} файла, включая чертежи).',
    many: 'Вайп карты выполнен ({count} файлов, включая чертежи).',
    other: 'Вайп карты выполнен ({count} файла, включая чертежи).'
  },
  'core.rust.ban.defaultReason': 'Забанен через QubiQ',
  'core.rust.wipe.updating': 'Обновляем Rust',
  'core.rust.kick.defaultReason': 'Выгнан',
}
