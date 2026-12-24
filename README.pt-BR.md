# DroidGuardian — instalador e site

**Idioma:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site: https://renatotuller.github.io/droidguardian-releases/

O DroidGuardian analisa um celular Android pelo computador, por meio do cabo USB, e aponta indícios de risco em aplicativos, permissões e configurações. Aqui, o risco é o de um aplicativo ou de uma configuração do sistema expor dados, acompanhar o uso do aparelho ou enfraquecer a proteção do Android. Um indício merece revisão e não prova que o aparelho foi comprometido. O Companion, no celular, é opcional. A análise é somente leitura, permanece neste computador, sem root, e não substitui um antivírus. Dado indisponível não significa que o aparelho esteja seguro.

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

Versão atual: **0.4.15**.

## Instalação

1. Baixe `DroidGuardian-0.4.15-setup.exe`.
2. Abra o arquivo e conclua a instalação. O programa cria atalhos e registra a desinstalação.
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

## Por que a depuração USB

O Android não deixa um computador comum ler, pelo cabo, a lista de aplicativos, as permissões, os processos e as configurações do celular. Essa leitura usa a depuração USB, uma opção que fica no modo desenvolvedor. Sem ativar o modo desenvolvedor, o menu da depuração USB não aparece. O celular pede que você autorize este computador. O programa não usa root. Depois da análise, você pode desligar a depuração USB. A transferência de arquivos usa a rede Wi-Fi e não depende da depuração USB.

## Transferência de arquivos entre aparelhos, cifrada de ponta a ponta

Os arquivos saem de um aparelho e chegam ao outro na mesma rede, sem passar por nuvem, servidor nem outro intermediário. Na primeira vez, as duas telas mostram o mesmo código. A pessoa confere esse código. Ele não viaja pela rede. Depois do pareamento, o conteúdo segue cifrado só entre esses aparelhos. Sem pareamento, nada é gravado. No uso comum, quem recebe aceita cada envio. Prazo ou senha, ligados por quem recebe, podem dispensar esse aceite. Fora dessas regras, o arquivo só entra depois do aceite. Instaladores e programas sempre perguntam antes de gravar.

## O que o programa não faz

- Não usa root, exploit nem desbloqueio de bootloader.
- Não captura mensagens, tela, credenciais nem o que é digitado.
- Não instala nem remove aplicativos sem a sua confirmação.
- Não envia o conteúdo da análise para um serviço externo.
- Não trata dado indisponível como seguro.
- Não substitui um antivírus e não remove aplicativos sozinho.

## Uso e responsabilidade

- Instalador gratuito para uso pessoal em aparelhos seus ou com autorização do dono.
- O software é oferecido como está, sem garantias.
- Um indício merece revisão. Não é prova de comprometimento.

Contato: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [www.renatotuller.com.br](https://www.renatotuller.com.br)
