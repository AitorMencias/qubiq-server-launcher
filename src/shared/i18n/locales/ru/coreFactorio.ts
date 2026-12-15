import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'Удаляем то, что серверу не нужно отрисовывать ({size} МБ)',
  'core.fa.map.generating': 'Создание карты',
  'core.fa.map.failed': 'Factorio так и не создал карту. Посмотрите журнал сервера.',
  'core.fa.log.ready': 'Сервер готов: уже можно заходить.',
  'core.fa.log.saving': 'Сохраняем игру…',
  'core.fa.log.badPassword': '{user} пытался войти с неверным паролем.',
  'core.fa.log.authFailed': '{user} не прошёл проверку учётной записи Factorio.',
  'core.fa.log.refused': 'Подключение {user} отклонено ({reason}).',
  'core.fa.log.stopping': 'Останавливаем сервер…',
  'core.fa.diag.portTitle': 'Порт уже занят',
  'core.fa.diag.portDetail':
    'Порт сервера использует другая программа. Смените порт в разделе Конфигурация → Подключение или закройте то, что его использует.',
  'core.fa.diag.versionTitle': 'Сохранение не подходит к установленной версии',
  'core.fa.diag.versionDetail':
    'Сохранение более новой версии нельзя открыть в более старой. Верните прежнюю версию в разделе Конфигурация → Версия.',
  'core.fa.diag.lockTitle': 'Эту папку уже использует другой Factorio',
  'core.fa.diag.lockDetail': 'Закройте запущенный сервер и запустите его снова.',
  'core.fa.diag.missingTitle': 'Нет игры для этого сервера',
  'core.fa.diag.missingDetail':
    'Нет Factorio, который использует этот сервер. Установите его снова в разделе Конфигурация → Сервер.',
  'core.fa.diag.cleanTitle': 'Сервер закрылся',
  'core.fa.diag.cleanDetail': 'Он закрылся нормально, сохранив игру.',
  'core.fa.diag.unknownTitle': 'Сервер неожиданно закрылся',
  'core.fa.diag.unknownDetail':
    'Он завершился с кодом {code}. Последние строки консоли обычно объясняют причину.',
  'core.fa.passwordShort': 'Пароль должен быть не короче {min} символов.',
  'core.fa.needSpaceAge': 'Перед созданием карты нужно указать, будет ли на сервере Space Age.',
  'core.fa.needFolder': 'Нужно указать, из какой папки копировать Factorio.',
  'core.fa.needAccount': 'Нужно указать, с какой учётной записи Steam скачивать Factorio.',
  'core.fa.unknownFolder': 'Неизвестно, из какой папки копировать Factorio.',
  'core.fa.install.copying': 'Копируем Factorio из уже установленной игры',
  'core.fa.install.downloading': 'Загрузка Factorio из Steam (около 5 ГБ)',
  'core.fa.install.preparing': 'Подготовка сервера',
  'core.fa.noSpaceAge':
    'На этой учётной записи Steam нет Space Age, поэтому сервер не может его использовать. Создайте сервер без Space Age.',
  'core.fa.install.trimming': 'Удаляем то, что серверу не нужно',
  'core.fa.rconSilent': 'Сервер работает, но не отвечает на консоль.',
  'core.fa.notResponding': 'Не отвечает.',
  'core.fa.log.saved': 'Игра сохранена.',
  'core.fa.mods.noRelease': 'У мода {mod} нет ни одной опубликованной версии.',
  'core.fa.mods.baseIsGame': 'Базовый мод — это сама игра: его нельзя удалить.',
  'core.fa.login.badCredentials': 'factorio.com не принимает это имя пользователя и пароль.',
  'core.fa.login.error': 'factorio.com ответил ошибкой ({status}).',
  'core.fa.login.noToken': 'factorio.com не вернул токен.',
  'core.fa.onlyFactorio': 'Эта операция есть только для серверов Factorio.',
  'core.fa.autosave.missing': 'Автосохранения {name} не существует.',
  'core.fa.save.inUse': 'Это сохранение, на котором играет сервер: его нельзя удалить.',
  'core.fa.mod.whoMissing': 'Нужно указать, кого.',
  'core.fa.mod.notConnected': '{player} не в сети.',
  'core.fa.library.notFactorio':
    'В этой папке нет Factorio. Нужна папка, в которой лежат «bin» и «data» (например, ...\\steamapps\\common\\Factorio, приложение {appId}).',
  'core.fa.defaultDescription': 'Сервер {name}',
  'core.fa.trim.saved': 'Сэкономлено {size} МБ',
}
