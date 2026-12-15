import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': 'ワールド名に使えるのは、文字、数字、空白、ピリオド、ハイフンだけです。',
  'core.vh.passwordInName': 'パスワードをサーバー名に含めることはできません。名前を見た人に知られてしまいます。',
  'core.vh.install.downloading': 'Steam から Valheim をダウンロードしています（初回は約 2 GB）',
  'core.vh.missingExe': 'サーバーの実行ファイルがありません。構成 → サーバー から再インストールしてください。',
  'core.vh.queryPortBusy':
    'Valheim がサーバーへの問い合わせに常に使うポート {query} が使用中です。これはゲームポート（{port}）の次のポートで、個別には変更できません。構成 → 接続 で別のゲームポートを選んでください。',
  'core.vh.gamePortClosed': 'サーバーのゲームポートが開いていません。',
  'core.vh.notListed':
    'あなたのアドレスで登録された Valheim サーバーは Steam にありません。「Steam の公開サーバーリストに表示する」にチェックを入れていなければ、これは普通です。この確認は公開されたサーバーでしか使えません。確実なのは、別のネットワークの人に入ってもらうことです。',
  'core.vh.log.ready': 'ワールドを読み込みました。サーバーはプレイヤーを受け付けています。',
  'core.vh.log.joinCode': 'クロスプレイで参加するためのコード：{code}',
  'core.vh.log.joined': '誰かが参加しました（Steam {id}）',
  'core.vh.log.left': '誰かが退出しました（Steam {id}）',
  'core.vh.log.bepinex': 'MOD ローダー BepInEx {version} が動作中です。',
  'core.vh.log.badDifficulty': 'ゲームが選ばれた難易度（{value}）を理解できませんでした。ワールドの元の難易度のままになります。',
  'core.vh.log.vcredist':
    'Windows に、Valheim のクロスプレイに必要な Microsoft の Visual C++ コンポーネントがありません。Microsoft の Web サイトからインストールして、サーバーを起動し直してください。',
  'core.vh.diag.vcredistTitle': 'Windows のコンポーネントが足りません',
  'core.vh.diag.vcredistDetail':
    'Valheim のクロスプレイには Microsoft の Visual C++ Redistributable が必要です。Microsoft の Web サイトから無料でダウンロードでき、その後サーバーを起動し直してください。',
  'core.vh.diag.portTitle': 'ポートはすでに使われています',
  'core.vh.diag.portDetail':
    '別のプログラムが、サーバーのポートか、Valheim が問い合わせに使う次のポートを使っています。構成 → 接続 でポートを変えるか、使っているものを閉じてください。',
  'core.vh.diag.vcredistExit':
    'Valheim のクロスプレイには Microsoft の Visual C++ Redistributable が必要ですが、インストールされていません。Microsoft の Web サイトから無料でダウンロードできます。それまでは、構成 → 設定 でクロスプレイをオフにできます。',
  'core.vh.diag.memoryTitle': 'PC のメモリが足りなくなりました',
  'core.vh.diag.memoryDetail': 'Valheim の要求は少ないですが、ほかのサーバーやゲーム本体を開いていると足りなくなることがあります。何か閉じてから、もう一度起動してください。',
  'core.vh.diag.crashedTitle': 'サーバーに障害が起きました',
  'core.vh.diag.crashedDetail':
    '内部エラーでゲームが終了しました。繰り返す場合は、構成 → サーバー から再インストールしてください。すべてを再ダウンロードせずにファイルを確認します。',
  'core.vh.diag.unknownTitle': 'サーバーが予期せず終了しました',
  'core.vh.diag.unknownDetail': '終了コード {code}。何が起きたかは、コンソールの最後の行を見てください。',
  'core.vh.log.saved': 'ワールドを保存しました。',
  'core.vh.ts.unreachable': 'Thunderstore に問い合わせできませんでした：{message}',
  'core.vh.ts.clientOnly': '作者がクライアント MOD として指定しています。サーバーでは何もせず、各プレイヤーが自分のゲームに入れます。',
  'core.vh.ts.badId': '{id} は Thunderstore が使う「作者-MOD」の形になっていません。',
  'core.vh.ts.notPackage':
    '{mod} としてダウンロードしたものは Thunderstore のパッケージではないようです。manifest.json がありません。サーバーには何も手を加えていません。',
  'core.vh.ts.pathTooLong':
    'このサーバーのフォルダーはディスクの深い場所にありすぎて、MOD を入れられません。パスが {length} 文字に達しますが、Windows が許すのは {max} 文字までです。BepInEx が読み込まれず、サーバーは MOD なしで起動してしまいます。アプリのデータフォルダーをもっと短い場所に移して（アプリの設定 → データフォルダー）、もう一度お試しください。',
  'core.vh.ts.preloaderFailed':
    'BepInEx が起動できず、サーバーは MOD なしで動いていました。ほとんどの場合、サーバーのフォルダーがディスクの深い場所にありすぎて、パスが Windows の上限の 260 文字を超えていることが原因です。',
  'core.vh.onlyValheim': 'この操作は Valheim サーバー専用です。',
  'core.vh.world.exists': '{name} という名前のワールドはすでにあります。',
  'core.vh.world.missing': 'ワールド {name} は存在しません。',
  'core.vh.world.deleteActive': '遊んでいるワールドは削除できません。先に別のワールドに切り替えてください。',
  'core.vh.mod.badId': '識別子ではないようです。Valheim はキャラクター名ではなく Steam ID（17 桁）を使います。その人が参加するとコンソールに表示されます。',
  'core.vh.mods.already': 'その MOD はすでにこのサーバーにあります。',
  'core.vh.mods.installingLoader': 'MOD ローダー BepInEx をインストールしています',
  'core.vh.mods.notHere': 'その MOD はこのサーバーにありません。',
  'core.vh.mods.removeModsFirst': '先に MOD を外してください。BepInEx がないと、どれも読み込まれません。',
  'core.vh.mods.notOnDisk': 'サーバーのフォルダーにありません。',
}
