import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'Файл мода, который нужно установить',
  'core.en.pickMod.button': 'Установить этот',
  'core.en.pickMod.filter': 'Мод Enshrouded (.dll, .zip)',
  'core.en.worldNameChars': 'Название мира может содержать только буквы, цифры, пробелы, точки и дефисы.',
  'core.en.install.downloading': 'Загрузка Enshrouded из Steam (около 8,8 ГБ в первый раз)',
  'core.en.missingExe': 'Нет исполняемого файла сервера. Переустановите его в разделе Конфигурация → Сервер.',
  'core.en.portOpenSilent':
    'У сервера открыт порт, но он ещё не отвечает. Обычно это значит, что мир ещё загружается.',
  'core.en.notListed':
    'В Steam по вашему адресу не зарегистрирован ни один сервер Enshrouded. Если вы только что его запустили, подождите минуту: регистрацию сервер делает сам, и это занимает немного времени. Настоящая проверка — чтобы зашёл кто-то из другой сети.',
  'core.en.log.ready': 'Мир загружен. Сервер уже принимает игроков.',
  'core.en.log.difficulty': 'Используемая сложность: {preset}.',
  'core.en.log.saving': 'Сохраняем мир…',
  'core.en.log.stopping': 'Закрываем сервер и сохраняем мир…',
  'core.en.log.joined': 'Кто-то вошёл на сервер.',
  'core.en.log.left': 'Кто-то вышел с сервера.',
  'core.en.log.versionMismatch':
    'Кто-то пытался войти с версией игры, отличной от серверной. Ему нужно обновить Enshrouded в Steam, или нужно обновить сервер.',
  'core.en.log.full': 'Сервер заполнен: кто-то пытался войти, но места не было.',
  'core.en.log.steamLost':
    'Сервер потерял связь со Steam. Пока она не вернётся, никто извне не найдёт его в списке игры.',
  'core.en.log.modFound': 'Мод найден: {mod}',
  'core.en.log.modLoading': 'Загрузка мода {mod}…',
  'core.en.log.modActive': 'Мод {mod} работает.',
  'core.en.log.modMismatch':
    'Мод {mod} не подходит к этой версии Enshrouded, и часть его функций работать не будет. Посмотрите, не выпустил ли автор новую версию.',
  'core.en.log.loader': 'Загрузчик модов Shroudtopia работает.',
  'core.en.diag.earlyStopTitle': 'Остановлен во время запуска',
  'core.en.diag.earlyStopDetail':
    'Команда завершения пришла раньше, чем сервер загрузил мир, поэтому он не успел сохраниться. Если вы только что его запустили, ничего не потеряно; если на нём уже какое-то время играли, восстановите последнюю копию.',
  'core.en.diag.portTitle': 'Порт уже занят',
  'core.en.diag.portDetail':
    'Порт сервера использует другая программа. Смените порт в разделе Конфигурация → Подключение или закройте то, что его использует.',
  'core.en.diag.vcredistTitle': 'Не хватает компонента Windows',
  'core.en.diag.vcredistDetail':
    'Enshrouded нужен Visual C++ Redistributable от Microsoft, а он не установлен. Он бесплатно скачивается с сайта Microsoft; после этого запустите сервер снова.',
  'core.en.diag.memoryTitle': 'Компьютеру не хватило памяти',
  'core.en.diag.memoryDetail':
    'Enshrouded требует немало: минимум 6 ГБ свободной памяти и 12 для комфортной работы. Закройте всё, что можно, включая другие серверы, и запустите снова.',
  'core.en.diag.steamTitle': 'Не удалось подключиться к Steam',
  'core.en.diag.steamDetail':
    'Серверу Enshrouded нужно связаться со Steam, чтобы его можно было найти. Проверьте подключение к интернету и что брандмауэр его не блокирует.',
  'core.en.diag.unknownTitle': 'Сервер неожиданно закрылся',
  'core.en.diag.unknownDetail':
    'Код выхода {code}. Посмотрите последние строки консоли, чтобы понять, что случилось.',
  'core.en.log.saved': 'Мир сохранён.',
  'core.en.loader.noAsset': 'В последнем выпуске Shroudtopia нет пакета с файлами. Попробуйте позже.',
  'core.en.loader.unzipping': 'Распаковка загрузчика',
  'core.en.loader.badPackage':
    'В пакете Shroudtopia загрузчик лежит не там, где ожидалось. На сервере ничего не тронуто.',
  'core.en.mod.badFile': 'Мод Enshrouded — это файл .dll или .zip с ним внутри. Это не то и не другое.',
  'core.en.mod.noDll':
    'В этом пакете нет ни одного .dll, а именно их загружает Shroudtopia. Проверьте, что это серверный мод, а не что-то другое.',
  'core.en.mod.noVersion': 'без версии',
  'core.en.onlyEnshrouded': 'Эта операция есть только для серверов Enshrouded.',
  'core.en.mod.missingOnDisk': 'Его нет в папке сервера. Его удалили вручную?',
  'core.en.mod.manual': 'добавлен вручную',
  'core.en.mod.manualHelp':
    'Вы положили его в папку сами, а не отсюда. Сервер всё равно его загрузит, но приложение не может его выключить или удалить.',
  'core.en.world.exists': 'Мир с названием {name} уже есть.',
  'core.en.world.missing': 'Мира {name} не существует.',
  'core.en.world.deleteActive': 'Нельзя удалить мир, в котором вы играете. Сначала переключитесь на другой.',
  'core.en.mods.removeModsFirst': 'Сначала удалите моды: без Shroudtopia ни один из них не загрузится.',
  'core.en.mods.installingLoader': 'Установка Shroudtopia, загрузчика модов',
  'core.en.mods.checking': 'Проверка пакета',
  'core.en.mods.exists': 'Мод с названием {mod} уже установлен.',
  'core.en.mods.notHere': 'Этого мода нет на сервере.',
}
