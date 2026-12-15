import type { coreValheim as source } from '../es/coreValheim'
import type { Translation } from '../../types'

export const coreValheim: Translation<typeof source> = {
  'core.vh.worldNameChars': 'O nome do mundo só pode ter letras, números, espaços, pontos e hífens.',
  'core.vh.passwordInName':
    'A senha não pode estar dentro do nome do servidor: qualquer um que o visse saberia.',
  'core.vh.install.downloading': 'Baixando o Valheim do Steam (uns 2 GB na primeira vez)',
  'core.vh.missingExe': 'Falta o executável do servidor. Reinstale-o em Configuração → Servidor.',
  'core.vh.queryPortBusy':
    'A porta {query}, que o Valheim sempre usa para responder perguntas sobre o servidor, está ocupada. É a seguinte à do jogo ({port}) e não pode ser mudada separadamente: escolha outra porta de jogo em Configuração → Conexão.',
  'core.vh.gamePortClosed': 'O servidor não está com a porta de jogo aberta.',
  'core.vh.notListed':
    'O Steam não tem nenhum servidor de Valheim registrado no seu endereço. Se você não marcou “Aparecer na lista pública de servidores do Steam”, é normal: essa verificação só funciona com servidores publicados. O teste de verdade é alguém de outra rede entrar.',
  'core.vh.log.ready': 'Mundo carregado. O servidor já aceita jogadores.',
  'core.vh.log.joinCode': 'Código para entrar com crossplay: {code}',
  'core.vh.log.joined': 'Alguém entrou (Steam {id})',
  'core.vh.log.left': 'Alguém saiu (Steam {id})',
  'core.vh.log.bepinex': 'Carregador de mods BepInEx {version} em funcionamento.',
  'core.vh.log.badDifficulty':
    'O jogo não entendeu a dificuldade escolhida ({value}). Fica a que o mundo tinha.',
  'core.vh.log.vcredist':
    'Falta ao Windows o componente Visual C++ da Microsoft, de que o Valheim precisa para o crossplay. Instale-o pelo site da Microsoft e ligue o servidor de novo.',
  'core.vh.diag.vcredistTitle': 'Falta um componente do Windows',
  'core.vh.diag.vcredistDetail':
    'O Valheim precisa do Visual C++ Redistributable da Microsoft para o crossplay. Ele pode ser baixado de graça no site da Microsoft; depois, ligue o servidor de novo.',
  'core.vh.diag.portTitle': 'A porta já está em uso',
  'core.vh.diag.portDetail':
    'Outro programa está usando a porta do servidor, ou a seguinte, que o Valheim usa para as consultas. Mude a porta em Configuração → Conexão ou feche o que estiver usando.',
  'core.vh.diag.vcredistExit':
    'O Valheim precisa do Visual C++ Redistributable da Microsoft para o crossplay, e ele não está instalado. Pode ser baixado de graça no site da Microsoft. Enquanto isso, você pode desativar o crossplay em Configuração → Ajustes.',
  'core.vh.diag.memoryTitle': 'O computador ficou sem memória',
  'core.vh.diag.memoryDetail':
    'O Valheim pede pouco, mas se você tiver outros servidores ou o próprio jogo abertos pode não sobrar espaço. Feche algo e ligue-o de novo.',
  'core.vh.diag.crashedTitle': 'O servidor falhou',
  'core.vh.diag.crashedDetail':
    'O jogo fechou por causa de um erro interno. Se acontecer de novo, reinstale-o em Configuração → Servidor: os arquivos são verificados sem baixar tudo de novo.',
  'core.vh.diag.unknownTitle': 'O servidor fechou inesperadamente',
  'core.vh.diag.unknownDetail':
    'Código de saída {code}. Veja as últimas linhas do console para saber o que aconteceu.',
  'core.vh.log.saved': 'Mundo salvo.',
  'core.vh.ts.unreachable': 'Não foi possível consultar o Thunderstore: {message}',
  'core.vh.ts.clientOnly':
    'O autor o marcou como mod de cliente: no servidor não faz nada, cada jogador o instala no seu jogo.',
  'core.vh.ts.badId': '{id} não tem a forma “Autor-Mod” que o Thunderstore usa.',
  'core.vh.ts.notPackage':
    'O que foi baixado de {mod} não parece um pacote do Thunderstore: não traz o manifest.json. Nada do servidor foi mexido.',
  'core.vh.ts.pathTooLong':
    'A pasta deste servidor está funda demais no disco para poder ter mods: o caminho chega a {length} caracteres e o Windows só aceita {max}. O BepInEx não carregaria e o servidor iniciaria sem nenhum mod. Mova a pasta de dados do app para um lugar mais curto (Configurações do app → Pasta de dados) e tente de novo.',
  'core.vh.ts.preloaderFailed':
    'O BepInEx não chegou a iniciar, então o servidor funcionou sem nenhum mod. Quase sempre é porque a pasta do servidor está funda demais no disco e os caminhos passam dos 260 caracteres que o Windows aceita.',
  'core.vh.onlyValheim': 'Esta operação só existe para servidores de Valheim.',
  'core.vh.world.exists': 'Já existe um mundo chamado {name}.',
  'core.vh.world.missing': 'O mundo {name} não existe.',
  'core.vh.world.deleteActive':
    'Não é possível apagar o mundo em que vocês estão jogando. Troque para outro antes.',
  'core.vh.mod.badId':
    'Isso não parece um identificador. O Valheim usa o ID do Steam (17 dígitos), não o nome do personagem: ele aparece no console quando essa pessoa entra.',
  'core.vh.mods.already': 'Esse mod já está neste servidor.',
  'core.vh.mods.installingLoader': 'Instalando o BepInEx, o carregador de mods',
  'core.vh.mods.notHere': 'Esse mod não está neste servidor.',
  'core.vh.mods.removeModsFirst': 'Tire os mods antes: sem o BepInEx, nenhum seria carregado.',
  'core.vh.mods.notOnDisk': 'Não está na pasta do servidor.',
}
