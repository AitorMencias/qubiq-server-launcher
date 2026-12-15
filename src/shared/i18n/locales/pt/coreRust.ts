import type { coreRust as source } from '../es/coreRust'
import type { Translation } from '../../types'

export const coreRust: Translation<typeof source> = {
  'core.rust.sizeRange': 'O tamanho do mapa tem que estar entre {min} e {max} metros.',
  'core.rust.seedRange': 'A seed tem que ser um número entre 1 e {max}.',
  'core.rust.unknownSetting': 'O Rust não tem nenhuma configuração chamada {key}.',
  'core.rust.install.downloading': 'Baixando o Rust do Steam (uns 5,5 GB na primeira vez)',
  'core.rust.install.reapplyOxide': 'Colocando o Oxide de volta',
  'core.rust.missingExe': 'Falta o executável do servidor. Reinstale-o em Configuração → Servidor.',
  'core.rust.rconPortBusy':
    'A porta {port} (TCP), que o app usa para falar com o servidor, está ocupada por outro programa. Mude a porta do servidor em Configuração → Conexão.',
  'core.rust.stopWhileGenerating':
    'O Rust não atende a ordem de desligar enquanto gera o mapa. Ele vai desligar, salvando, assim que terminar: com um mapa grande, alguns minutos.',
  'core.rust.portOpenSilent':
    'O servidor está com a porta aberta, mas ainda não responde. Costuma ser porque ainda está gerando o mapa.',
  'core.rust.notListed':
    'O Steam não tem nenhum servidor de Rust registrado no seu endereço. Se você acabou de ligá-lo, espere um minuto: o próprio servidor faz o cadastro para fora assim que o mapa fica pronto. O teste de verdade é alguém de outra rede entrar.',
  'core.rust.log.ready': 'Mapa carregado. O servidor já aceita jogadores.',
  'core.rust.log.preparingMap':
    'Preparando o mapa ({size} m, seed {seed}). Se for novo, gerá-lo leva alguns minutos.',
  'core.rust.log.loadingSave': 'Recuperando o que foi construído ({count} objetos do mapa)…',
  'core.rust.log.steamReady': 'Conectado ao Steam: o servidor já aparece na lista do jogo.',
  'core.rust.log.saving': 'Salvando o mapa…',
  'core.rust.log.stopping': 'Desligando o servidor…',
  'core.rust.log.rconBadPassword': 'Algo tentou entrar no console remoto do servidor com uma senha errada.',
  'core.rust.log.oxideLoading': 'Carregando o Oxide, o carregador de plugins…',
  'core.rust.log.oxideCompiler': 'O Oxide está baixando o compilador dele (só na primeira vez).',
  'core.rust.log.pluginLoaded': 'Plugin em funcionamento: {plugin} (versão {version}).',
  'core.rust.log.pluginBroken':
    'O plugin {plugin} não compila com esta versão do Rust: não vai funcionar. Procure uma versão nova em Configuração → Plugins.',
  'core.rust.diag.cleanTitle': 'O servidor foi desligado',
  'core.rust.diag.cleanDetail': 'Desligou normalmente, salvando o mapa (alguém mandou “quit” pelo console).',
  'core.rust.diag.portTitle': 'A porta já está em uso',
  'core.rust.diag.portDetail':
    'Outro programa está usando alguma das portas do servidor (a de jogo ou as duas seguintes). Mude a porta em Configuração → Conexão ou feche o que estiver usando.',
  'core.rust.diag.memoryTitle': 'O computador ficou sem memória',
  'core.rust.diag.memoryDetail':
    'O Rust é o mais pesado de todos: um mapa médio usa mais de 4 GB só para iniciar. Feche o que puder —incluindo outros servidores— ou escolha um mapa menor no próximo wipe.',
  'core.rust.diag.oxideTitle': 'O Oxide não combina com esta versão do Rust',
  'core.rust.diag.oxideDetail':
    'O carregador de plugins é de outra versão do jogo. Veja Configuração → Plugins: se o Oxide novo já saiu, dá para colocá-lo de volta; se não, removê-lo deixa o servidor como veio do Steam.',
  'core.rust.diag.unknownTitle': 'O servidor fechou inesperadamente',
  'core.rust.diag.unknownDetail':
    'Código de saída {code}. Veja as últimas linhas do console para saber o que aconteceu.',
  'core.rust.log.saved': 'Mapa salvo.',
  'core.rust.oxide.noLatest': 'O uMod não diz qual é a última versão do Oxide. Tente mais tarde.',
  'core.rust.oxide.notLatestBuild':
    'O servidor não está na última versão do Rust, e o Oxide só sai para a última. Atualize o servidor antes em Configuração → Servidor.',
  'core.rust.oxide.onlyPublic': 'O Oxide só é instalado na versão de sempre do Rust, não em ramos de teste.',
  'core.rust.oxide.notYet':
    'O Oxide para a versão do Rust deste mês ainda não saiu. Costuma levar algumas horas depois do patch; enquanto isso o servidor funciona, mas sem plugins.',
  'core.rust.oxide.badPackage': 'O pacote do Oxide não traz o que se esperava. Nada do servidor foi mexido.',
  'core.rust.umod.unknownAuthor': 'autor desconhecido',
  'core.rust.umod.notDirect': 'O uMod não o distribui diretamente: é preciso conseguir na página dele.',
  'core.rust.umod.badName': '{name} não é um nome de plugin válido.',
  'core.rust.umod.unknown': 'O uMod não tem nenhum plugin de Rust chamado {name}.',
  'core.rust.umod.notDirectNamed':
    'O uMod não distribui {name} diretamente: é preciso conseguir na página dele.',
  'core.rust.umod.hashMismatch': 'O arquivo de {name} não bate com o que o uMod publica. Não foi instalado.',
  'core.rust.onlyRust': 'Esta operação só existe para servidores de Rust.',
  'core.rust.playerGone': '{player} não está mais no servidor.',
  'core.rust.plugin.missingOnDisk': 'Não está na pasta de plugins. Foi apagado à mão?',
  'core.rust.plugin.manualHelp':
    'Você o colocou na pasta, não pelo uMod. O Oxide o carrega do mesmo jeito e dá para desativá-lo ou removê-lo por aqui, mas o app não sabe de onde ele vem e não pode avisar de versões novas.',
  'core.rust.oxide.waiting':
    'A última atualização do Rust tirou o Oxide e a versão deste mês ainda não saiu. Enquanto isso o servidor funciona, mas sem plugins. Volte a olhar em algumas horas: assim que sair, é só um clique para colocar.',
  'core.rust.oxide.finding': 'Procurando o Oxide desta versão do Rust',
  'core.rust.umod.downloading': 'Baixando {name} do uMod',
  'core.rust.plugin.manual': 'colocado à mão',
  'core.rust.wipe.inProgress': 'Já há um wipe em andamento neste servidor.',
  'core.rust.wipe.restarting': 'O servidor vai reiniciar agora para começar um mapa novo.',
  'core.rust.wipe.stopping': 'Desligando o servidor',
  'core.rust.wipe.logStopping': 'Wipe do mapa: desligando o servidor.',
  'core.rust.wipe.backingUp': 'Guardando um backup do mapa atual',
  'core.rust.wipe.checkingUpdate': 'Vendo se há versão nova do Rust',
  'core.rust.wipe.logUpdating': 'Wipe do mapa: atualizando o Rust.',
  'core.rust.wipe.deleting': 'Apagando o mapa',
  'core.rust.wipe.starting': 'Ligando com o mapa novo',
  'core.rust.wipe.scheduledStart': 'Saiu o patch do mês: começa o wipe programado.',
  'core.rust.wipe.scheduledFailed': 'O wipe programado falhou: {message}',
  'core.rust.settingRange': '{name} tem que estar entre {min} e {max}.',
  'core.rust.badSteamId': 'Isso não é um identificador do Steam: são 17 dígitos que começam com 7656.',
  'core.rust.offlineBanNeedsId':
    'Com o servidor desligado, o banimento é pelo identificador do Steam: 17 dígitos que começam com 7656.',
  'core.rust.kickNeedsRunning': 'Para expulsar alguém, o servidor tem que estar ligado.',
  'core.rust.notOnServer': 'Não está mais no servidor.',
  'core.rust.plugins.removeFirst': 'Tire os plugins antes: sem o Oxide, nenhum seria carregado.',
  'core.rust.oxide.removing': 'Apagando os arquivos do Oxide',
  'core.rust.oxide.restoring': 'Devolvendo os arquivos originais do jogo',
  'core.rust.oxide.waitingShort':
    'O Oxide está esperando a versão deste mês: até ela sair, nenhum plugin seria carregado.',
  'core.rust.plugins.notHere': 'Esse plugin não está neste servidor.',
  'core.rust.wipe.done': {
    one: 'Wipe do mapa feito ({count} arquivo).',
    other: 'Wipe do mapa feito ({count} arquivos).'
  },
  'core.rust.wipe.doneBlueprints': {
    one: 'Wipe do mapa feito ({count} arquivo, projetos incluídos).',
    other: 'Wipe do mapa feito ({count} arquivos, projetos incluídos).'
  },
  'core.rust.ban.defaultReason': 'Banido pelo QubiQ',
  'core.rust.wipe.updating': 'Atualizando o Rust',
  'core.rust.kick.defaultReason': 'Expulso',
}
