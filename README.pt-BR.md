# DroidGuardian — instalador e site

**Idioma:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site: https://renatotuller.github.io/droidguardian-releases/

O DroidGuardian analisa um celular Android pelo computador, via cabo USB, e aponta indícios de risco em aplicativos, permissões e configurações. O Companion, no aparelho, é opcional. A análise é somente leitura, sem root, e não substitui um antivírus. Dado indisponível não significa que o aparelho esteja seguro.

> Este repositório contém **apenas o instalador do Windows** e a documentação de uso.
> **Não** inclui o código-fonte do programa.

| | |
|---|---|
| **Programa no computador** | DroidGuardian para Windows |
| **Aplicativo no celular** | Companion, opcional |
| **Análise** | Cabo USB e depuração USB |
| **Companion** | Android 8 ou superior |
| **Idiomas** | Português, English, Español, Français, 中文 |
| **Preço** | Gratuito para uso pessoal |

## Download

Baixe o instalador mais recente em **[Releases](https://github.com/renatotuller/droidguardian-releases/releases/latest)**.

Versão atual: **0.4.14**.

## Instalação

1. Baixe `DroidGuardian-0.4.14-setup.exe`.
2. Abra o arquivo e conclua a instalação. O programa cria atalhos e registra a desinstalação.
3. No celular, ligue a depuração USB e conecte o cabo.
4. Em Conectar celular, atualize a lista e selecione o aparelho autorizado.
5. O Companion é opcional. Instale, atualize ou remova só pela tela Conectar celular, com confirmação.

## Telas

As capturas do site mostram o programa no Windows e o Companion no Android. O nome da rede e os endereços IP foram ocultados.

## O que o programa faz

- Lista aplicativos, permissões, origem da instalação e configurações sensíveis.
- Examina APKs no computador e compara hashes com uma base local de indicadores.
- Mostra processos, memória e conexões enquanto o celular está autorizado no cabo.
- Na página Rede, compara o Wi-Fi do computador e do celular. Dado indisponível não confirma que as redes sejam iguais nem que o aparelho esteja seguro.
- Exporta relatório HTML e PDF. Os dados da análise permanecem neste computador.
- Troca arquivos com outros aparelhos que usam o DroidGuardian na mesma rede Wi-Fi, depois do pareamento e do aceite da leva. A cópia segue em canal cifrado.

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
Site: [renatotuller.com](https://renatotuller.com)
