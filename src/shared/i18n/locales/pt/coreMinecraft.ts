import type { coreMinecraft as source } from '../es/coreMinecraft'
import type { Translation } from '../../types'

export const coreMinecraft: Translation<typeof source> = {
  'core.mc.pickImport.title': 'Pasta do servidor que você quer trazer',
  'core.mc.pickImport.button': 'Escolher esta pasta',
  'core.mc.pickStart.title': 'Arquivo com que o servidor inicia',
  'core.mc.pickStart.button': 'Iniciar com este',
  'core.mc.pickStart.filter': 'Arquivo de inicialização (.bat, .cmd, .jar)',
  'core.mc.import.leftovers':
    'O servidor já está no QubiQ, mas não foi possível apagar tudo em {path}. Não é mais necessário: apague quando quiser.',
  'core.mc.custom.noVersionChange':
    'Um servidor personalizado não muda de versão pelo app: o que há na pasta dele é decidido pelo modpack ou pelo instalador.',
  'core.mc.version.noServer': '{type} não publica servidor para a versão {version}.',
  'core.mc.import.incomplete':
    'Este servidor não terminou de ser trazido, e a pasta dele continua onde estava. Apague-o e adicione de novo (no modo avançado também dá para tentar de novo com “Reinstalar servidor”).',
  'core.mc.props.unknown': 'Configuração desconhecida ao criar o servidor: {key}',
  'core.mc.props.invalid': 'Valor inválido para {name}: {value}',
  'core.mc.content.unsupported': 'Este tipo de servidor não aceita plugins nem mods.',
  'core.mc.content.worldConfig': 'Ajustes deste mundo ({world})',
  'core.mc.content.defaultConfigs': 'Modelo que os mundos novos copiam',
  'core.mc.content.tooBigNote': 'Grande demais para editar aqui',
  'core.mc.content.badPath': 'Caminho de configuração inválido.',
  'core.mc.content.notContent': 'Esse arquivo não é de um plugin nem de um mod.',
  'core.mc.content.notEditable': 'Este formato não pode ser editado pelo app.',
  'core.mc.content.tooBig': 'O arquivo é grande demais para editar aqui.',
  'core.mc.content.notUtf8Reason': 'o arquivo não está em UTF-8',
  'core.mc.content.notUtf8':
    'O arquivo não está salvo em UTF-8 e pode estragar ao ser gravado. Abra-o com um editor de texto.',
  'core.mc.content.changed':
    'O arquivo mudou desde que você o abriu: talvez o próprio plugin o tenha reescrito, ou você o editou à mão. Abra-o de novo para ver o que ele tem agora.',
  'core.mc.content.notUtf8Short': 'O arquivo não está salvo em UTF-8: abra-o com um editor de texto.',
  'core.mc.content.roundTrip':
    'Não foi salvo: o resultado não era lido igual ao original. Por favor, nos avise.',
  'core.mc.content.badFileName': 'Nome de arquivo inválido.',
  'core.mc.official.missing':
    'O app não traz {plugin}. Se for uma instalação, reinstale-a; em desenvolvimento, “npm run plugins” o baixa.',
  'core.mc.official.unknown': 'O plugin oficial {id} não existe.',
  'core.mc.official.incompatible': '{plugin} não é compatível com este tipo de servidor.',
  'core.mc.official.unsupported': 'Este tipo de servidor não aceita plugins.',
  'core.mc.official.noConfig': 'Ainda não há configuração de {plugin}. Instale-o primeiro.',
  'core.mc.official.partialSave':
    'Não foi possível salvar: {labels}. Seu {file} não tem essas opções e o modelo do app também não, então talvez o plugin tenha mudado de formato. O resto foi salvo.',
  'core.mc.start.outside': 'O arquivo de inicialização tem que estar dentro da pasta do servidor.',
  'core.mc.start.badType': 'O arquivo de inicialização tem que ser um .bat, um .cmd ou um .jar.',
  'core.mc.start.generated':
    '{file} é gerado pelo QubiQ a cada inicialização a partir do original. Escolha o original.',
  'core.mc.start.missing': 'O arquivo de inicialização {file} não existe.',
  'core.mc.folder.notAbsolute': 'O caminho da pasta não está completo.',
  'core.mc.folder.missing': 'Essa pasta não existe.',
  'core.mc.folder.link': 'Essa pasta é um atalho para outra. Escolha a pasta de verdade.',
  'core.mc.folder.notFolder': 'Isso não é uma pasta.',
  'core.mc.folder.drive': 'Não dá para trazer um disco inteiro. Escolha a pasta do servidor.',
  'core.mc.folder.isQubiq': 'Essa pasta já é do QubiQ.',
  'core.mc.folder.containsQubiq':
    'Essa pasta contém os dados do QubiQ. Escolha a pasta do servidor, não uma que os contenha.',
  'core.mc.folder.personal':
    'É uma pasta pessoal ou do sistema (Área de Trabalho, Documentos, Downloads...). Escolha a pasta do servidor, não a que o contém: ela será movida inteira.',
  'core.mc.folder.notMinecraft':
    'Não parece um servidor de Minecraft: não tem server.properties, eula.txt nem nada que o inicie. Escolha a pasta onde está o run.bat (ou o .jar) do servidor.',
  'core.mc.folder.noStart': 'Não há nenhum .bat, .cmd ou .jar na pasta para iniciá-lo.',
  'core.mc.start.notFound':
    'O arquivo de inicialização {file} não foi encontrado. Escolha outro em Ajustes → Arquivo de inicialização.',
  'core.mc.move.link':
    'A pasta tem um link para outro lugar ({path}) e não pode ser copiada entre discos sem levar junto o que está do outro lado. Tire-o ou mova a pasta do servidor para o mesmo disco do QubiQ.',
  'core.mc.move.busy':
    'Não é possível mover {folder}: algo está usando a pasta. Feche o servidor se ele estiver aberto fora do QubiQ, e qualquer programa ou janela de console que tenha algo de dentro aberto, e tente de novo. A pasta continua onde estava, sem mudanças.',
  'core.mc.move.targetNotEmpty':
    'A pasta do servidor no QubiQ já tem coisas dentro, então nada é trazido por cima. Apague este servidor e adicione de novo.',
  'core.mc.move.prepareFailed':
    'Não é possível preparar a pasta do servidor no QubiQ ({code}). Tente de novo em um instante. Sua pasta continua onde estava, sem mudanças.',
  'core.mc.move.moving': 'Movendo a pasta do servidor',
  'core.mc.move.gone': 'A pasta {folder} não existe mais.',
  'core.mc.move.copying': 'Copiando do outro disco: {copied} de {total} MB',
  'core.mc.move.mismatch':
    'A cópia não ficou igual à original (faltam arquivos ou os tamanhos não batem). Nada foi apagado: a pasta continua onde estava.',
  'core.mc.move.removingOriginal': 'Cópia concluída. Apagando a pasta original',
  'core.mc.installer.runFailed': 'Não foi possível executar o instalador do {name}: {message}',
  'core.mc.installer.exitCode':
    'O instalador do {name} terminou com o código {code}.\nÚltimas linhas:\n{tail}',
  'core.mc.installer.noOutput':
    'O instalador do {name} terminou, mas não gerou nem argfile nem jar executável. Costuma ser porque o antivírus bloqueou a gravação ou o download das bibliotecas foi interrompido. Confira o launcher.log e tente de novo.',
  'core.mc.forge.finding': 'Procurando a versão recomendada do Forge',
  'core.mc.forge.downloading': 'Baixando o instalador do Forge',
  'core.mc.forge.installing': 'Instalando o Forge (isso pode levar alguns minutos)',
  'core.mc.forge.noLaunch':
    'Não dá para saber como iniciar este servidor Forge. Talvez a instalação tenha ficado pela metade: tente reinstalar a instância.',
  'core.mc.install.noInstaller': 'Não há instalador para a distribuição {distribution}.',
  'core.mc.neoforge.finding': 'Procurando a última versão do NeoForge',
  'core.mc.neoforge.downloading': 'Baixando o instalador do NeoForge',
  'core.mc.neoforge.installing': 'Instalando o NeoForge (isso pode levar alguns minutos)',
  'core.mc.neoforge.noLaunch':
    'Não dá para saber como iniciar este servidor NeoForge. Talvez a instalação tenha ficado pela metade: tente reinstalar a instância.',
  'core.mc.vanilla.catalog': 'Consultando o catálogo da Mojang',
  'core.mc.download.server': 'Baixando o servidor',
  'core.mc.paper.findingAny': 'Procurando o último build do Paper, incluindo os de teste',
  'core.mc.paper.findingStable': 'Procurando o último build estável do Paper',
  'core.mc.fabric.meta': 'Consultando os metadados do Fabric',
  'core.mc.fabric.ready': 'Fabric pronto. A primeira inicialização vai precisar de conexão.',
  'core.mc.fabric.missingJar':
    'Falta o fabric-server-launch.jar. A instalação ficou incompleta: reinstale a instância.',
  'core.mc.java.noExe':
    'O Java {major} foi baixado, mas o java.exe não foi encontrado no pacote. Confira se o antivírus não bloqueou a extração.',
  'core.mc.java.unzipFailed': 'Não foi possível descompactar {file}: {message}',
  'core.mc.diag.portTitle': 'Essa porta já está em uso',
  'core.mc.diag.portDetail':
    'Outro programa (ou talvez outro servidor seu já ligado) está usando a porta. Você pode mudá-la e tentar de novo.',
  'core.mc.diag.javaTitle': 'Esta versão precisa de um Java mais novo',
  'core.mc.diag.javaDetail':
    'O servidor foi compilado com uma versão do Java mais nova que a que está sendo usada. Podemos baixar a correta automaticamente.',
  'core.mc.diag.memoryTitle': 'O servidor ficou sem memória',
  'core.mc.diag.memoryDetail':
    'A RAM atribuída agora não é suficiente. Aumentá-la costuma resolver, desde que seu computador tenha folga.',
  'core.mc.diag.eulaTitle': 'Falta aceitar o EULA do Minecraft',
  'core.mc.diag.eulaDetail':
    'A Mojang exige aceitar as condições dela antes de rodar um servidor. Só é preciso confirmar uma vez por servidor.',
  'core.mc.diag.portDetailShort': 'Outro programa está usando a mesma porta.',
  'core.mc.diag.crashTitle': 'O servidor fechou inesperadamente',
  'core.mc.diag.exitTail': 'Código de saída {code}. Últimas linhas do registro:\n{tail}',
  'core.mc.diag.exitEmpty': 'Código de saída {code}. Não houve mensagens no registro.',
  'core.mc.ping.timeout': 'O servidor não respondeu a tempo.',
  'core.mc.ping.closed': 'O servidor fechou a conexão sem responder.',
  'core.mc.ping.unexpected': 'Resposta inesperada do servidor.',
  'core.mc.ping.incomplete': 'Resposta incompleta do servidor.',
  'core.mc.ping.unreadable': 'O servidor devolveu uma resposta ilegível.',
  'core.mc.check.status': 'O serviço de verificação respondeu {status}.',
  'core.mc.check.unreachable': 'Não foi possível contatar o serviço.',
  'core.mc.onlyMinecraft': 'Esta operação só existe para servidores de Minecraft.',
  'core.mc.custom.onlyCustomStart': 'Só os servidores personalizados escolhem o arquivo de inicialização.',
  'core.mc.versions.none': 'Não há nenhuma versão disponível para {distribution}.',
  'core.mc.fabric.noLoader': 'O Fabric não devolveu nenhuma versão do loader.',
  'core.mc.fabric.noInstaller': 'O Fabric não devolveu nenhuma versão do instalador.',
  'core.mc.forge.noVersion': 'O Forge não publica nenhuma versão para o Minecraft {version}.',
  'core.mc.mojang.unknown': 'A versão {version} não existe no catálogo da Mojang.',
  'core.mc.mojang.noServer':
    'A versão {version} não publica servidor para baixar. As versões muito antigas não trazem server.jar (§4.1).',
  'core.mc.neoforge.noVersion': 'O NeoForge não publica nenhuma versão para o Minecraft {version}.',
  'core.mc.neoforge.onlyBeta':
    'O NeoForge só tem versões de teste para o Minecraft {version} (a última é {latest}). Escolha outra versão ou aceite a versão de teste ao criar o servidor.',
  'core.mc.paper.experimental':
    'O último build do Paper para {version} é experimental ({channel}). Escolha outra versão ou marque a caixa de versão de teste ao criar o servidor.',
  'core.mc.paper.noDownload': 'O Paper não publica download de servidor para {version}.',
  'core.mc.world.nameEmpty': 'Dê um nome ao mundo.',
  'core.mc.world.nameTooLong': 'O nome é longo demais (no máximo 40 caracteres).',
  'core.mc.world.nameChars': 'O nome não pode conter < > : " / \\ | ? *',
  'core.mc.world.nameInvalid': 'O nome contém caracteres inválidos.',
  'core.mc.world.nameTrailing': 'O nome não pode terminar em ponto nem em espaço.',
  'core.mc.world.nameSuffix': 'Esse sufixo está reservado para as dimensões. Escolha outro nome.',
  'core.mc.world.nameReserved': 'O servidor usa esse nome para outra coisa. Escolha outro.',
  'core.mc.world.nameWindows': 'O Windows reserva esse nome. Escolha outro.',
  'core.mc.world.exists': 'Já existe um mundo chamado {name}.',
  'core.mc.world.missing': 'O mundo {name} não existe ou está incompleto.',
  'core.mc.world.activeDelete': 'Não é possível apagar o mundo ativo. Ative outro primeiro e tente de novo.',
  'core.mc.world.gone': 'O mundo {name} não existe mais.',
  'core.mc.java.checking': 'Verificando o Java {major}',
  'core.mc.java.downloading': 'Baixando o Java {major}',
  'core.mc.java.installing': 'Instalando o Java {major}',
}
