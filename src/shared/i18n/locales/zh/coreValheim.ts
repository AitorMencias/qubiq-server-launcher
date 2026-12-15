import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': '世界名称只能包含字母、数字、空格、句点和连字符。',
  'core.vh.passwordInName': '密码不能出现在服务器名称中：任何看到名称的人都会知道密码。',
  'core.vh.install.downloading': '正在从 Steam 下载 Valheim（首次约 2 GB）',
  'core.vh.missingExe': '缺少服务器可执行文件。请在“配置 → 服务器”中重新安装。',
  'core.vh.queryPortBusy':
    'Valheim 始终用来回应服务器查询的端口 {query} 已被占用。它是游戏端口（{port}）的下一个端口，不能单独更改：请在“配置 → 连接”中换一个游戏端口。',
  'core.vh.gamePortClosed': '服务器没有打开游戏端口。',
  'core.vh.notListed':
    'Steam 上没有登记在你地址上的 Valheim 服务器。如果你没有勾选“显示在 Steam 的公开服务器列表中”，这很正常：这项检测只适用于已公开的服务器。真正的测试是让其他网络的人加入。',
  'core.vh.log.ready': '世界已加载。服务器已开始接受玩家。',
  'core.vh.log.joinCode': '跨平台联机的加入代码：{code}',
  'core.vh.log.joined': '有人加入了（Steam {id}）',
  'core.vh.log.left': '有人离开了（Steam {id}）',
  'core.vh.log.bepinex': 'BepInEx 模组加载器 {version} 正在运行。',
  'core.vh.log.badDifficulty': '游戏无法识别所选的难度（{value}），将保留世界原有的难度。',
  'core.vh.log.vcredist': 'Windows 缺少 Microsoft 的 Visual C++ 组件，Valheim 的跨平台联机需要它。请从 Microsoft 网站安装后重新启动服务器。',
  'core.vh.diag.vcredistTitle': '缺少一个 Windows 组件',
  'core.vh.diag.vcredistDetail':
    'Valheim 的跨平台联机需要 Microsoft 的 Visual C++ Redistributable。可以从 Microsoft 网站免费下载；之后请重新启动服务器。',
  'core.vh.diag.portTitle': '端口已被占用',
  'core.vh.diag.portDetail': '其他程序正在使用服务器的端口，或其下一个端口（Valheim 用于查询）。请在“配置 → 连接”中更换端口，或关闭正在使用它的程序。',
  'core.vh.diag.vcredistExit':
    'Valheim 的跨平台联机需要 Microsoft 的 Visual C++ Redistributable，但没有安装。可以从 Microsoft 网站免费下载。在此之前，你可以在“配置 → 设置”中关闭跨平台联机。',
  'core.vh.diag.memoryTitle': '电脑内存不足',
  'core.vh.diag.memoryDetail': 'Valheim 要求不高，但如果开着其他服务器或游戏本身，可能就不够了。请关闭一些程序后重新启动。',
  'core.vh.diag.crashedTitle': '服务器出错了',
  'core.vh.diag.crashedDetail': '游戏因内部错误而关闭。如果反复出现，请在“配置 → 服务器”中重新安装：会检查文件，而不用全部重新下载。',
  'core.vh.diag.unknownTitle': '服务器意外关闭',
  'core.vh.diag.unknownDetail': '退出代码 {code}。请查看控制台的最后几行了解发生了什么。',
  'core.vh.log.saved': '世界已保存。',
  'core.vh.ts.unreachable': '无法查询 Thunderstore：{message}',
  'core.vh.ts.clientOnly': '作者将它标记为客户端模组：在服务器上不起作用，每位玩家在自己的游戏里安装。',
  'core.vh.ts.badId': '{id} 不符合 Thunderstore 使用的“作者-模组”格式。',
  'core.vh.ts.notPackage': '为 {mod} 下载的内容看起来不是 Thunderstore 包：其中没有 manifest.json。服务器上的内容没有被改动。',
  'core.vh.ts.pathTooLong':
    '这个服务器的文件夹在磁盘上放得太深，无法使用模组：路径长达 {length} 个字符，而 Windows 只允许 {max} 个。BepInEx 将无法加载，服务器会在没有任何模组的情况下启动。请把应用的数据文件夹移到路径更短的位置（应用设置 → 数据文件夹）后重试。',
  'core.vh.ts.preloaderFailed':
    'BepInEx 没能启动，所以服务器在没有任何模组的情况下运行了。几乎总是因为服务器文件夹在磁盘上放得太深，路径超过了 Windows 允许的 260 个字符。',
  'core.vh.onlyValheim': '此操作只适用于 Valheim 服务器。',
  'core.vh.world.exists': '已经有名为 {name} 的世界。',
  'core.vh.world.missing': '世界 {name} 不存在。',
  'core.vh.world.deleteActive': '不能删除你们正在玩的世界。请先切换到另一个世界。',
  'core.vh.mod.badId': '这看起来不像标识符。Valheim 使用 Steam ID（17 位数字），而不是角色名：那个人加入时，它会出现在控制台中。',
  'core.vh.mods.already': '该模组已经在这个服务器上。',
  'core.vh.mods.installingLoader': '正在安装模组加载器 BepInEx',
  'core.vh.mods.notHere': '该模组不在这个服务器上。',
  'core.vh.mods.removeModsFirst': '请先移除模组：没有 BepInEx，它们都无法加载。',
  'core.vh.mods.notOnDisk': '不在服务器文件夹中。',
}
