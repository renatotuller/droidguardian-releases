# DroidGuardian — instalador e site

**Idioma:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site: https://renatotuller.github.io/droidguardian-releases/

O DroidGuardian analisa celulares Android e monitora o computador com Windows.

**Android:** O DroidGuardian analisa o celular pelo computador, por meio do cabo USB, e aponta indícios de risco em aplicativos, permissões e configurações. Esses indícios incluem a exposição de dados, o acompanhamento do uso do aparelho e o enfraquecimento da proteção do Android. O Companion, no celular, é opcional.

**Windows:** Quando você ativa o monitoramento, o DroidGuardian registra a instalação, a atualização e a desinstalação de programas e as alterações no Registro do Windows. Ele também cria backups criptografados do Registro do Windows. Na versão instalada, um serviço mantém o monitoramento em funcionamento mesmo com o aplicativo fechado.

Um indício merece revisão e não prova que o celular ou o computador foi comprometido. A análise é somente leitura, não usa root e permanece neste computador. O DroidGuardian não substitui um antivírus. Dado indisponível não significa que o celular ou o computador esteja seguro.

> Este repositório contém **apenas o instalador do Windows** e a documentação de uso.
> **Não** inclui o código-fonte do programa.

| | |
|---|---|
| **Programa no computador** | DroidGuardian para Windows |
| **Aplicativo no celular** | Companion, opcional |
| **Análise** | Pelo cabo USB, com modo desenvolvedor e depuração USB |
| **Companion** | Android 8 ou superior |
| **Idiomas** | Português, English, Español, Français, 中文 |
| **Preço** | Gratuito para uso pessoal |

## Download

Baixe o instalador mais recente em **[Releases](https://github.com/renatotuller/droidguardian-releases/releases/latest)**.

Versão atual: **0.4.22**.

## Instalação

1. Baixe `DroidGuardian-0.4.22-setup.exe`.
2. Abra o arquivo. Quando o instalador pedir, defina e confirme uma senha de desinstalação de 8 a 128 caracteres. Depois, conclua a instalação. O instalador cria atalhos e registra a desinstalação.
3. No celular, ative o modo desenvolvedor, ligue a depuração USB e conecte o cabo. Autorize este computador quando o celular pedir.
4. Em Conectar celular, atualize a lista e selecione o aparelho autorizado.
5. O Companion é opcional. Instale, atualize ou remova só pela tela Conectar celular, com confirmação.

## Telas

As capturas do site mostram o programa no Windows e o Companion no Android. O nome da rede e os endereços IP foram ocultados.

## O que o programa faz

- Lista aplicativos, permissões, origem da instalação e configurações sensíveis.
- Examina APKs no computador e compara hashes com uma base local de indicadores.
- Mostra processos, memória e conexões enquanto o celular está autorizado no cabo.
- Na página Rede, compara o Wi-Fi do computador com o do celular. Dado indisponível não confirma que as redes sejam iguais nem que o aparelho esteja seguro.
- Exporta relatório HTML e PDF. Os dados da análise permanecem neste computador.
- Troca arquivos direto com outros aparelhos que usam o DroidGuardian na mesma rede Wi-Fi, sem servidor, nuvem nem intermediário. A cópia segue cifrada de ponta a ponta, depois do pareamento e do aceite da leva.
- Na página Windows, você pode ativar separadamente as opções Monitorar programas e Monitorar o Registro do Windows. O DroidGuardian registra quando programas são instalados, atualizados ou desinstalados e quando o Registro do Windows muda. As duas opções vêm desativadas e só são ativadas após a sua confirmação. Durante o monitoramento, o DroidGuardian apenas lê essas informações. Na versão instalada, o serviço DroidGuardian Monitor continua o monitoramento com o aplicativo fechado. Você também pode ativar a opção Iniciar com o Windows, que abre o DroidGuardian na área de notificação quando você entra no Windows.
- Durante o monitoramento, o serviço DroidGuardian Monitor lê as áreas acessíveis do Registro do computador e da conta do Windows associada ao serviço. Essas áreas podem conter dados confidenciais. Uma área indisponível não foi incluída na leitura. Isso não significa que o computador esteja seguro. Uma alteração não confirma uma ameaça. O DroidGuardian aponta indícios e não substitui um antivírus.
- O backup diário do Registro do Windows vem ativado por padrão e cria um backup por dia enquanto o monitoramento do Registro do Windows estiver ativado. Você pode desativar o backup diário ou criar um backup manual. Na versão instalada, é preciso informar a senha de desinstalação para desativar o backup diário. O DroidGuardian salva o histórico e os backups de forma criptografada e os mantém somente neste computador. Os backups contêm somente as áreas acessíveis do Registro do Windows. Na versão instalada, após a associação da conta, o serviço guarda esses dados, e somente a conta associada pode acessá-los pelo aplicativo. Os backups guardados pelo serviço não podem ser abertos em outro computador. Você pode verificar a integridade dos backups e compará-los. Após a sua confirmação, você também pode exportar de um backup uma chave do Registro do Windows para um arquivo .reg. O arquivo exportado não é criptografado e pode conter dados confidenciais. Importar esse arquivo altera o Registro do Windows e pode danificar o Windows. O DroidGuardian não restaura o Windows automaticamente.
- Para desinstalar o DroidGuardian, é preciso informar uma senha de desinstalação de 8 a 128 caracteres, definida durante a instalação. Se você atualizar de uma versão anterior que ainda não tem essa senha, o instalador também pedirá que você a defina. As atualizações seguintes mantêm a mesma senha. Guarde a senha em um lugar seguro. Não é possível recuperar uma senha de desinstalação esquecida.

- A versão instalada do DroidGuardian para Windows inclui o serviço DroidGuardian Monitor, visível em Serviços do Windows. Ele inicia com o Windows usando a conta Sistema Local e executa o monitoramento que você ativou, mesmo com o aplicativo fechado e antes do login. Durante o monitoramento, o serviço lê o Registro do computador e o da conta associada, sem ler as áreas SAM e SECURITY nem o Registro de outros usuários. Um backup como administrador pode incluir essas áreas e o Registro de outros usuários. É necessário informar a senha de desinstalação para desativar o serviço ou o monitoramento, para atualizar manualmente e para desinstalar o DroidGuardian.
- Todos os backups do Registro do Windows com 15 dias ou mais, inclusive os manuais e os feitos como administrador, são apagados automaticamente. São mantidos até 7 backups diários, 3 manuais e 2 feitos como administrador. A limpeza automática não apaga os arquivos exportados.
- Na versão instalada para Windows, o serviço DroidGuardian Monitor verifica se há novas versões no repositório público e instala em segundo plano somente versões mais recentes e assinadas. A atualização automática vem ativada e, por padrão, ocorre sem avisos. O download e a instalação automáticos ocorrem sem pedir senha. Você pode desativar a atualização automática ou ativar os avisos em Configurações. Nas opções de atualização automática em Configurações, a senha de desinstalação é exigida somente para desativar as atualizações automáticas. A instalação aguarda o término das operações em andamento e o fechamento da janela do aplicativo. Se a instalação falhar, a versão anterior é restaurada. O Companion continua exigindo confirmação para ser instalado ou atualizado.
- O próprio DroidGuardian compacta os backups do Registro do Windows no formato 7z com alta compressão e depois os criptografa, sem precisar de outro programa. Os backups antigos continuam disponíveis e são convertidos gradualmente, mantendo a data original. A conversão não reinicia o prazo de 15 dias para a exclusão automática.

## Por que a depuração USB

O Android não deixa um computador comum ler, pelo cabo, a lista de aplicativos, as permissões, os processos e as configurações do celular. Essa leitura usa a depuração USB, uma opção que fica no modo desenvolvedor. Sem ativar o modo desenvolvedor, o menu da depuração USB não aparece. O celular pede que você autorize este computador. O programa não usa root. Depois da análise, você pode desligar a depuração USB. A transferência de arquivos usa a rede Wi-Fi e não depende da depuração USB.

## Transferência de arquivos entre aparelhos, cifrada de ponta a ponta

Os arquivos saem de um aparelho e chegam ao outro na mesma rede, sem passar por nuvem, servidor nem outro intermediário. Na primeira vez, as duas telas mostram o mesmo código. A pessoa confere esse código. Ele não viaja pela rede. Depois do pareamento, o conteúdo segue cifrado só entre esses aparelhos. Sem pareamento, nada é gravado. No uso comum, quem recebe aceita cada envio. Prazo ou senha, ligados por quem recebe, podem dispensar esse aceite. Fora dessas regras, o arquivo só entra depois do aceite. Instaladores e programas sempre perguntam antes de gravar.

## O que o programa não faz

- Não usa root, exploit nem desbloqueio de bootloader.
- Não captura mensagens, tela nem o que é digitado. A análise do celular não captura credenciais. Se você ativar o monitoramento do Registro do Windows, os dados salvos e os backups poderão conter credenciais já armazenadas no Registro do Windows.
- Não instala nem remove aplicativos sem a sua confirmação, com uma exceção: a atualização automática do próprio DroidGuardian para Windows. Essa função vem ativada na versão instalada e instala novas versões assinadas em segundo plano, sem pedir confirmação nem senha. Nas opções de atualização automática em Configurações, a senha de desinstalação é exigida somente para desativar as atualizações automáticas.
- Não envia o conteúdo da análise para um serviço externo.
- Não trata dado indisponível como seguro.
- Não substitui um antivírus e não remove aplicativos sozinho.

## Uso e responsabilidade

- Instalador gratuito para uso pessoal em aparelhos seus ou com autorização do dono.
- O software é oferecido como está, sem garantias.
- Um indício merece revisão. Não é prova de comprometimento.

Contato: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [www.renatotuller.com.br](https://www.renatotuller.com.br)
