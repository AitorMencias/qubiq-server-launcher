import type { coreZomboid as source } from '../es/coreZomboid'
import type { Translation } from '../../types'

export const coreZomboid: Translation<typeof source> = {
  'core.pz.presetMissing':
    'O jogo não traz a predefinição de dificuldade {file}. Reinstale o servidor em Configuração → Servidor.',
  'core.pz.firstStart.exited':
    'O servidor fechou durante a primeira inicialização. Veja o registro da instância.',
  'core.pz.firstStart.timeout':
    'O servidor não conseguiu iniciar em dez minutos. Tente reinstalá-lo em Configuração → Servidor.',
  'core.pz.firstStart.generating': 'Gerando o mundo ({seconds} s)',
  'core.pz.firstStart.stopping': 'Salvando e desligando o servidor',
  'core.pz.adminPasswordShort':
    'A senha de administrador tem que ter pelo menos {min} caracteres: com ela se manda na partida inteira.',
  'core.pz.adminPasswordChars': 'A senha de administrador não pode ter espaços nem aspas.',
  'core.pz.serverPasswordShort': 'A senha do servidor tem que ter pelo menos {min} caracteres.',
  'core.pz.needDifficulty': 'É preciso escolher uma dificuldade para a partida.',
  'core.pz.install.downloading': 'Baixando o Project Zomboid do Steam (uns 6,7 GB na primeira vez)',
  'core.pz.install.firstStart': 'Ligando o servidor pela primeira vez',
  'core.pz.install.applying': 'Aplicando o que você escolheu',
  'core.pz.missingJava':
    'Falta o Java que vem com o servidor do Zomboid. Reinstale-o em Configuração → Servidor.',
  'core.pz.rconSilent': 'O servidor está ligado, mas não responde ao console.',
  'core.pz.log.joining': '{player} está tentando entrar…',
  'core.pz.log.ready': 'Mundo carregado. O servidor já aceita jogadores.',
  'core.pz.log.adminCreated': 'Conta de administrador {name} criada.',
  'core.pz.log.playing': '{player} já está jogando.',
  'core.pz.log.modMissing':
    'O mod {mod} não foi encontrado: o servidor vai seguir sem ele. Veja em Configuração → Mods.',
  'core.pz.log.modLoaded': 'Mod carregado: {mod}.',
  'core.pz.log.saving': 'Salvando a partida…',
  'core.pz.log.stopping': 'Desligando o servidor…',
  'core.pz.log.upnpSearching':
    'Procurando um roteador que abra as portas sozinho. O app deixa isso desligado, então não deve demorar.',
  'core.pz.log.upnpNone':
    'Seu roteador não abre portas sozinho. Se quiser que gente de fora entre, veja Configuração → Conexão.',
  'core.pz.diag.portTitle': 'A porta já está em uso',
  'core.pz.diag.portDetail':
    'Outro programa está usando a porta do servidor. Mude a porta em Configuração → Conexão ou feche o que estiver usando.',
  'core.pz.diag.memoryTitle': 'Ficou sem memória',
  'core.pz.diag.memoryDetail':
    'O Zomboid pede bastante, e a Build 42 mais que a anterior. Aumente a memória dele em Configuração → Ajustes, ou feche algo para abrir espaço.',
  'core.pz.diag.filesTitle': 'Falta algo do jogo',
  'core.pz.diag.filesDetail':
    'Faltam arquivos ao servidor. Reinstale-o em Configuração → Servidor: o que existe é verificado sem baixar tudo de novo.',
  'core.pz.diag.cleanTitle': 'O servidor foi desligado',
  'core.pz.diag.cleanDetail': 'Desligou normalmente, salvando a partida.',
  'core.pz.diag.unknownTitle': 'O servidor fechou inesperadamente',
  'core.pz.diag.unknownDetail':
    'Código de saída {code}. Veja as últimas linhas do console para saber o que aconteceu.',
  'core.pz.mods.downloading': 'Baixando o mod da Oficina Steam',
  'core.pz.mods.noModInside':
    'O que foi baixado não tem nenhum mod dentro. Talvez seja um item da Oficina que não é um mod (um mapa de imagens, uma tradução avulsa) ou o autor o tenha enviado errado.',
  'core.pz.mods.placing': 'Colocando o mod no servidor',
  'core.pz.mods.emptyItem': 'O item da Oficina veio vazio.',
  'core.pz.mods.notDownloaded': 'Ainda não foi baixado.',
  'core.pz.mods.wrongVersion': 'Não serve para esta versão do jogo: foi feito para a {versions}.',
  'core.pz.mods.noVersionFolder':
    'Não tem pasta de versão, então o servidor não o encontra. Foi feito no estilo antigo.',
  'core.pz.mods.missingDeps': 'Precisa de outros mods que não estão: {mods}.',
  'core.pz.onlyZomboid': 'Esta operação só existe para servidores de Project Zomboid.',
  'core.pz.ini.notWritten':
    'O servidor ainda não escreveu a configuração dele. Ligue-o uma vez e volte aqui.',
  'core.pz.ini.rconPassword': 'é a senha do console remoto, que o app gerencia',
  'core.pz.ini.managed': 'o app cuida disso e o reescreve a cada inicialização',
  'core.pz.ini.managedKey':
    '{key} é cuidado pelo app: mude em Configuração, não aqui, ou vai se perder na próxima inicialização.',
  'core.pz.ini.notAccepted': 'O servidor não aceitou {key}: {answer}',
  'core.pz.sandbox.notWritten':
    'O servidor ainda não escreveu as regras da partida. Ligue-o uma vez e volte aqui.',
  'core.pz.sandbox.version': 'é a versão do formato, definida pelo jogo',
  'core.pz.notConnected': '{player} não está conectado.',
  'core.pz.account.needBoth': 'São necessários o nome de usuário e a senha dele.',
  'core.pz.account.nameSpaces': 'O nome de usuário não pode ter espaços.',
  'core.pz.account.passwordChars': 'A senha não pode ter espaços nem aspas.',
  'core.pz.account.exists': 'Já existe uma conta {name}.',
  'core.pz.account.passwordEmpty': 'A senha não pode ficar vazia.',
  'core.pz.mods.badLink':
    'Isso não é um mod da Oficina. Cole o link dele (o da barra do navegador) ou o número.',
  'core.pz.mods.already': 'Esse mod já está neste servidor.',
  'core.pz.mods.otherGame': 'Esse item da Oficina é de outro jogo, não do Project Zomboid.',
  'core.pz.mods.notHere': 'Esse mod não está neste servidor.',
  'core.pz.needRunning':
    'O servidor precisa estar ligado: no Zomboid as contas ficam no banco de dados do próprio servidor e só ele pode mexer nelas.',
  'core.pz.whoMissing': 'É preciso dizer quem.',
  'core.pz.order.ban': 'O servidor não entendeu a ordem de banir, então não fez nada. Respondeu: {answer}',
  'core.pz.order.setRole':
    'O servidor não entendeu a ordem de mudar o nível de acesso, então não fez nada. Respondeu: {answer}',
  'core.pz.order.kick':
    'O servidor não entendeu a ordem de expulsar, então não fez nada. Respondeu: {answer}',
  'core.pz.order.addAccount':
    'O servidor não entendeu a ordem de criar a conta, então não fez nada. Respondeu: {answer}',
  'core.pz.order.setPassword':
    'O servidor não entendeu a ordem de mudar a senha, então não fez nada. Respondeu: {answer}',
  'core.pz.ini.noAnswer': 'sem resposta',
  'core.pz.log.saved': 'Partida salva.',
  'core.pz.notResponding': 'Não responde.',
}
