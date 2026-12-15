import type { coreEnshrouded as source } from '../es/coreEnshrouded'
import type { Translation } from '../../types'

export const coreEnshrouded: Translation<typeof source> = {
  'core.en.pickMod.title': 'Arquivo do mod que você quer instalar',
  'core.en.pickMod.button': 'Instalar este',
  'core.en.pickMod.filter': 'Mod do Enshrouded (.dll, .zip)',
  'core.en.worldNameChars': 'O nome do mundo só pode ter letras, números, espaços, pontos e hífens.',
  'core.en.install.downloading': 'Baixando o Enshrouded do Steam (uns 8,8 GB na primeira vez)',
  'core.en.missingExe': 'Falta o executável do servidor. Reinstale-o em Configuração → Servidor.',
  'core.en.portOpenSilent':
    'O servidor está com a porta aberta, mas ainda não responde. Costuma ser porque ainda está carregando o mundo.',
  'core.en.notListed':
    'O Steam não tem nenhum servidor de Enshrouded registrado no seu endereço. Se você acabou de ligá-lo, espere um minuto: o próprio servidor faz o cadastro para fora e demora um pouco. O teste de verdade é alguém de outra rede entrar.',
  'core.en.log.ready': 'Mundo carregado. O servidor já aceita jogadores.',
  'core.en.log.difficulty': 'Dificuldade em uso: {preset}.',
  'core.en.log.saving': 'Salvando o mundo…',
  'core.en.log.stopping': 'Desligando o servidor e salvando o mundo…',
  'core.en.log.joined': 'Alguém entrou no servidor.',
  'core.en.log.left': 'Alguém saiu do servidor.',
  'core.en.log.versionMismatch':
    'Alguém tentou entrar com uma versão do jogo diferente da do servidor. Essa pessoa tem que atualizar o Enshrouded no Steam, ou é preciso atualizar o servidor.',
  'core.en.log.full': 'O servidor está cheio: alguém tentou entrar e não havia lugar.',
  'core.en.log.steamLost':
    'O servidor perdeu a conexão com o Steam. Enquanto ela não voltar, ninguém de fora vai encontrá-lo na lista do jogo.',
  'core.en.log.modFound': 'Mod localizado: {mod}',
  'core.en.log.modLoading': 'Carregando o mod {mod}…',
  'core.en.log.modActive': 'Mod {mod} em funcionamento.',
  'core.en.log.modMismatch':
    'O mod {mod} não combina com esta versão do Enshrouded e parte do que ele faz não vai funcionar. Veja se o autor publicou uma versão nova.',
  'core.en.log.loader': 'Carregador de mods Shroudtopia em funcionamento.',
  'core.en.diag.earlyStopTitle': 'Foi desligado enquanto iniciava',
  'core.en.diag.earlyStopDetail':
    'A ordem de desligar chegou antes de o servidor terminar de carregar o mundo, então ele não teve tempo de salvar. Se você tinha acabado de ligá-lo, nada se perde; se já estava sendo jogado havia um tempo, restaure o último backup.',
  'core.en.diag.portTitle': 'A porta já está em uso',
  'core.en.diag.portDetail':
    'Outro programa está usando a porta do servidor. Mude a porta em Configuração → Conexão ou feche o que estiver usando.',
  'core.en.diag.vcredistTitle': 'Falta um componente do Windows',
  'core.en.diag.vcredistDetail':
    'O Enshrouded precisa do Visual C++ Redistributable da Microsoft, e ele não está instalado. Pode ser baixado de graça no site da Microsoft; depois, ligue o servidor de novo.',
  'core.en.diag.memoryTitle': 'O computador ficou sem memória',
  'core.en.diag.memoryDetail':
    'O Enshrouded pede bastante: 6 GB livres no mínimo e 12 para rodar com folga. Feche o que puder —incluindo outros servidores— e ligue-o de novo.',
  'core.en.diag.steamTitle': 'Não conseguiu conectar ao Steam',
  'core.en.diag.steamDetail':
    'O servidor do Enshrouded precisa falar com o Steam para ser encontrado. Verifique a conexão com a internet e se o firewall não o está bloqueando.',
  'core.en.diag.unknownTitle': 'O servidor fechou inesperadamente',
  'core.en.diag.unknownDetail':
    'Código de saída {code}. Veja as últimas linhas do console para saber o que aconteceu.',
  'core.en.log.saved': 'Mundo salvo.',
  'core.en.loader.noAsset':
    'A última publicação do Shroudtopia não traz o pacote com os arquivos. Tente mais tarde.',
  'core.en.loader.unzipping': 'Descompactando o carregador',
  'core.en.loader.badPackage':
    'O pacote do Shroudtopia não traz o carregador onde se esperava. Nada do servidor foi mexido.',
  'core.en.mod.badFile':
    'Um mod do Enshrouded é um arquivo .dll, ou um .zip que o tenha dentro. Isso não é nenhuma das duas coisas.',
  'core.en.mod.noDll':
    'Esse pacote não traz nenhum .dll, que é o que o Shroudtopia carrega. Confira se é um mod de servidor e não de outra coisa.',
  'core.en.mod.noVersion': 'sem versão',
  'core.en.onlyEnshrouded': 'Esta operação só existe para servidores de Enshrouded.',
  'core.en.mod.missingOnDisk': 'Não está na pasta do servidor. Foi apagado à mão?',
  'core.en.mod.manual': 'colocado à mão',
  'core.en.mod.manualHelp':
    'Você o colocou na pasta, não por aqui. O servidor vai carregá-lo do mesmo jeito, mas o app não pode desativá-lo nem removê-lo.',
  'core.en.world.exists': 'Já existe um mundo chamado {name}.',
  'core.en.world.missing': 'O mundo {name} não existe.',
  'core.en.world.deleteActive':
    'Não é possível apagar o mundo em que vocês estão jogando. Troque para outro antes.',
  'core.en.mods.removeModsFirst': 'Tire os mods antes: sem o Shroudtopia, nenhum seria carregado.',
  'core.en.mods.installingLoader': 'Instalando o Shroudtopia, o carregador de mods',
  'core.en.mods.checking': 'Verificando o pacote',
  'core.en.mods.exists': 'Já há um mod instalado chamado {mod}.',
  'core.en.mods.notHere': 'Esse mod não está neste servidor.',
}
