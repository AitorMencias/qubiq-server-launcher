import type { coreFactorio as source } from '../es/coreFactorio'
import type { Translation } from '../../types'

export const coreFactorio: Translation<typeof source> = {
  'core.fa.trim.removing': 'Tirando o que um servidor não desenha ({size} MB)',
  'core.fa.map.generating': 'Gerando o mapa',
  'core.fa.map.failed': 'O Factorio não chegou a criar o mapa. Veja o registro do servidor.',
  'core.fa.log.ready': 'Servidor pronto: já dá para entrar.',
  'core.fa.log.saving': 'Salvando a partida…',
  'core.fa.log.badPassword': '{user} tentou entrar sem a senha correta.',
  'core.fa.log.authFailed': '{user} não passou na verificação de conta do Factorio.',
  'core.fa.log.refused': 'A conexão de {user} foi recusada ({reason}).',
  'core.fa.log.stopping': 'Desligando o servidor…',
  'core.fa.diag.portTitle': 'A porta já está em uso',
  'core.fa.diag.portDetail':
    'Outro programa está usando a porta do servidor. Mude a porta em Configuração → Conexão ou feche o que estiver usando.',
  'core.fa.diag.versionTitle': 'A partida não bate com a versão instalada',
  'core.fa.diag.versionDetail':
    'Uma partida salva com uma versão mais nova não pode ser aberta com uma mais antiga. Volte à versão que você tinha em Configuração → Versão.',
  'core.fa.diag.lockTitle': 'Já há outro Factorio com esta pasta',
  'core.fa.diag.lockDetail': 'Feche o servidor que estiver ligado e ligue-o de novo.',
  'core.fa.diag.missingTitle': 'Falta o jogo deste servidor',
  'core.fa.diag.missingDetail':
    'O Factorio que este servidor usa não está lá. Instale-o de novo em Configuração → Servidor.',
  'core.fa.diag.cleanTitle': 'O servidor foi desligado',
  'core.fa.diag.cleanDetail': 'Desligou normalmente, salvando a partida.',
  'core.fa.diag.unknownTitle': 'O servidor desligou inesperadamente',
  'core.fa.diag.unknownDetail':
    'Terminou com o código {code}. As últimas linhas do console costumam dizer por quê.',
  'core.fa.passwordShort': 'A senha tem que ter pelo menos {min} caracteres.',
  'core.fa.needSpaceAge': 'É preciso dizer se o servidor tem Space Age antes de criar o mapa.',
  'core.fa.needFolder': 'É preciso dizer de qual pasta copiar o Factorio.',
  'core.fa.needAccount': 'É preciso dizer com qual conta do Steam baixar o Factorio.',
  'core.fa.unknownFolder': 'Não se sabe de qual pasta copiar o Factorio.',
  'core.fa.install.copying': 'Copiando o Factorio da instalação que você já tem',
  'core.fa.install.downloading': 'Baixando o Factorio do Steam (uns 5 GB)',
  'core.fa.install.preparing': 'Preparando o servidor',
  'core.fa.noSpaceAge':
    'Esta conta do Steam não tem Space Age, então o servidor não pode usá-lo. Crie o servidor sem Space Age.',
  'core.fa.install.trimming': 'Tirando o que um servidor não precisa',
  'core.fa.rconSilent': 'O servidor está ligado, mas não responde ao console.',
  'core.fa.notResponding': 'Não responde.',
  'core.fa.log.saved': 'Partida salva.',
  'core.fa.mods.noRelease': 'O mod {mod} não tem nenhuma versão publicada.',
  'core.fa.mods.baseIsGame': 'O mod base é o próprio jogo: não pode ser removido.',
  'core.fa.login.badCredentials': 'O factorio.com não aceita esse usuário e essa senha.',
  'core.fa.login.error': 'O factorio.com respondeu com um erro ({status}).',
  'core.fa.login.noToken': 'O factorio.com não devolveu um token.',
  'core.fa.onlyFactorio': 'Esta operação só existe para servidores de Factorio.',
  'core.fa.autosave.missing': 'O salvamento automático {name} não existe.',
  'core.fa.save.inUse': 'Essa é a partida que o servidor está jogando: não pode ser apagada.',
  'core.fa.mod.whoMissing': 'É preciso dizer quem.',
  'core.fa.mod.notConnected': '{player} não está conectado.',
  'core.fa.library.notFactorio':
    'O Factorio não está nessa pasta. Tem que ser a que contém “bin” e “data” (por exemplo, ...\\steamapps\\common\\Factorio, do app {appId}).',
  'core.fa.defaultDescription': 'Servidor do {name}',
  'core.fa.trim.saved': '{size} MB economizados',
}
