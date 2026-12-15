import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'В игре нет пресета сложности {file}. Переустановите сервер в разделе Конфигурация → Сервер.',
  'core.pz.firstStart.exited': 'Сервер закрылся во время первого запуска. Посмотрите журнал экземпляра.',
  'core.pz.firstStart.timeout':
    'Сервер не запустился за десять минут. Попробуйте переустановить его в разделе Конфигурация → Сервер.',
  'core.pz.firstStart.generating': 'Создание мира ({seconds} с)',
  'core.pz.firstStart.stopping': 'Сохраняем и останавливаем сервер',
  'core.pz.adminPasswordShort':
    'Пароль администратора должен быть не короче {min} символов: он даёт власть над всей игрой.',
  'core.pz.adminPasswordChars': 'В пароле администратора не может быть пробелов и кавычек.',
  'core.pz.serverPasswordShort': 'Пароль сервера должен быть не короче {min} символов.',
  'core.pz.needDifficulty': 'Нужно выбрать сложность игры.',
  'core.pz.install.downloading': 'Загрузка Project Zomboid из Steam (около 6,7 ГБ в первый раз)',
  'core.pz.install.firstStart': 'Первый запуск сервера',
  'core.pz.install.applying': 'Применяем выбранное',
  'core.pz.missingJava':
    'Нет Java, которая идёт с сервером Zomboid. Переустановите его в разделе Конфигурация → Сервер.',
  'core.pz.rconSilent': 'Сервер работает, но не отвечает на консоль.',
  'core.pz.log.joining': '{player} пытается войти…',
  'core.pz.log.ready': 'Мир загружен. Сервер уже принимает игроков.',
  'core.pz.log.adminCreated': 'Создана учётная запись администратора {name}.',
  'core.pz.log.playing': '{player} уже играет.',
  'core.pz.log.modMissing':
    'Мод {mod} не найден: сервер продолжит без него. Проверьте его в разделе Конфигурация → Моды.',
  'core.pz.log.modLoaded': 'Мод загружен: {mod}.',
  'core.pz.log.saving': 'Сохраняем игру…',
  'core.pz.log.stopping': 'Останавливаем сервер…',
  'core.pz.log.upnpSearching':
    'Ищем роутер, который сам открывает порты. Приложение это отключает, так что долго ждать не придётся.',
  'core.pz.log.upnpNone':
    'Ваш роутер сам порты не открывает. Если хотите, чтобы заходили извне, загляните в раздел Конфигурация → Подключение.',
  'core.pz.diag.portTitle': 'Порт уже занят',
  'core.pz.diag.portDetail':
    'Порт сервера использует другая программа. Смените порт в разделе Конфигурация → Подключение или закройте то, что его использует.',
  'core.pz.diag.memoryTitle': 'Не хватило памяти',
  'core.pz.diag.memoryDetail':
    'Zomboid требует немало, а Build 42 — больше прежней. Увеличьте ему память в разделе Конфигурация → Настройки или закройте что-нибудь, чтобы освободить место.',
  'core.pz.diag.filesTitle': 'Не хватает части игры',
  'core.pz.diag.filesDetail':
    'У сервера не хватает файлов. Переустановите его в разделе Конфигурация → Сервер: файлы проверяются без повторной загрузки всего.',
  'core.pz.diag.cleanTitle': 'Сервер закрылся',
  'core.pz.diag.cleanDetail': 'Он закрылся нормально, сохранив игру.',
  'core.pz.diag.unknownTitle': 'Сервер неожиданно закрылся',
  'core.pz.diag.unknownDetail':
    'Код выхода {code}. Посмотрите последние строки консоли, чтобы понять, что случилось.',
  'core.pz.mods.downloading': 'Загрузка мода из мастерской Steam',
  'core.pz.mods.noModInside':
    'В скачанном нет ни одного мода. Возможно, это предмет мастерской, который не является модом (карта изображений, отдельный перевод), или автор загрузил его неправильно.',
  'core.pz.mods.placing': 'Размещаем мод на сервере',
  'core.pz.mods.emptyItem': 'Предмет мастерской оказался пустым.',
  'core.pz.mods.notDownloaded': 'Он ещё не скачан.',
  'core.pz.mods.wrongVersion': 'Не подходит для этой версии игры: сделан для {versions}.',
  'core.pz.mods.noVersionFolder':
    'В нём нет папки версии, поэтому сервер его не находит. Он сделан по-старому.',
  'core.pz.mods.missingDeps': 'Ему нужны другие моды, которых нет: {mods}.',
  'core.pz.onlyZomboid': 'Эта операция есть только для серверов Project Zomboid.',
  'core.pz.ini.notWritten':
    'Сервер ещё не записал свою конфигурацию. Запустите его один раз и возвращайтесь сюда.',
  'core.pz.ini.rconPassword': 'это пароль удалённой консоли, им управляет приложение',
  'core.pz.ini.managed': 'им управляет приложение и перезаписывает при каждом запуске',
  'core.pz.ini.managedKey':
    '{key} управляет приложение: меняйте это в Конфигурации, а не здесь, иначе изменение потеряется при следующем запуске.',
  'core.pz.ini.notAccepted': 'Сервер не принял {key}: {answer}',
  'core.pz.sandbox.notWritten':
    'Сервер ещё не записал правила игры. Запустите его один раз и возвращайтесь сюда.',
  'core.pz.sandbox.version': 'это версия формата, её задаёт игра',
  'core.pz.notConnected': '{player} не в сети.',
  'core.pz.account.needBoth': 'Нужны имя пользователя и его пароль.',
  'core.pz.account.nameSpaces': 'В имени пользователя не может быть пробелов.',
  'core.pz.account.passwordChars': 'В пароле не может быть пробелов и кавычек.',
  'core.pz.account.exists': 'Учётная запись {name} уже есть.',
  'core.pz.account.passwordEmpty': 'Пароль не может быть пустым.',
  'core.pz.mods.badLink':
    'Это не мод из мастерской. Вставьте его ссылку (из адресной строки браузера) или номер.',
  'core.pz.mods.already': 'Этот мод уже есть на сервере.',
  'core.pz.mods.otherGame': 'Этот предмет мастерской для другой игры, а не для Project Zomboid.',
  'core.pz.mods.notHere': 'Этого мода нет на сервере.',
  'core.pz.needRunning':
    'Сервер должен быть запущен: в Zomboid учётные записи хранятся в базе данных самого сервера, и менять их может только он.',
  'core.pz.whoMissing': 'Нужно указать, кого.',
  'core.pz.order.ban': 'Сервер не понял команду бана, поэтому ничего не сделал. Он ответил: {answer}',
  'core.pz.order.setRole':
    'Сервер не понял команду смены уровня доступа, поэтому ничего не сделал. Он ответил: {answer}',
  'core.pz.order.kick': 'Сервер не понял команду выгнать, поэтому ничего не сделал. Он ответил: {answer}',
  'core.pz.order.addAccount':
    'Сервер не понял команду создания учётной записи, поэтому ничего не сделал. Он ответил: {answer}',
  'core.pz.order.setPassword':
    'Сервер не понял команду смены пароля, поэтому ничего не сделал. Он ответил: {answer}',
  'core.pz.ini.noAnswer': 'нет ответа',
  'core.pz.log.saved': 'Игра сохранена.',
  'core.pz.notResponding': 'Не отвечает.',
}
