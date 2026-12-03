# NanoClaw para finanças pessoais

Fork do [NanoClaw](https://github.com/qwibitai/nanoclaw) (MIT) preparado para um agente financeiro pessoal,
o **Serverino**, que conversa pelo **Telegram** e trabalha sobre um livro contábil em
[Beancount](https://beancount.github.io/) criado a partir do template [**finance-as-code**](https://github.com/devpro-br/finance-as-code).

## O que este fork muda
Seguindo o modelo do NanoClaw, toda mudança é uma skill. O núcleo continua igual ao original:

| Skill | O que faz | Estado neste fork |
|---|---|---|
| `/add-telegram` (oficial) | Canal do Telegram, com suporte a mais de um bot | aplicada |
| `/add-finance` (deste fork) | Cria o agente Serverino a partir do template `financas`, com Beancount 3 no container e o livro montado | pronta para aplicar com os seus dados |

## Por que só Telegram
- A API de bots do Telegram é **gratuita**. No WhatsApp, o caminho oficial é a API paga da Meta.
- Bots do Telegram **entram em grupos**: dá para dividir o agente com quem divide as despesas da casa.
- É um canal comum entre desenvolvedores, com integração simples.

O NanoClaw não traz canais no núcleo; cada um é uma skill. Este fork simplesmente não aplica `/add-whatsapp`.

## Instalação
Pré-requisitos: Docker (ou Apple Container), Node e pnpm, Claude Code, e um repositório **privado** com o
seu livro, criado a partir do `finance-as-code`.

1. Clone este fork e rode `bash nanoclaw.sh` (instalação do NanoClaw).
2. No Claude Code, dentro da pasta: `/add-telegram` (crie o bot no @BotFather quando pedido).
3. `/add-finance`: informe o caminho do seu livro. Por padrão o livro é montado **só para leitura**.
4. Pergunte ao bot: "quanto gastei este mês por categoria?"

Na primeira resposta o agente instala o Beancount 3 dentro do container; as seguintes são rápidas.

## Onde ficam as regras
- **Regras de finanças** (classificação, consultas, orçamento, fechamento): no `AGENTS.md` e em `skills/` do seu livro.
  Assim, qualquer outro agente que abrir o livro segue as mesmas regras.
- **Persona e comportamento no chat**: no template `financas`, dentro de `.claude/skills/add-finance/template/`.

## Atualizar
Use `/update-nanoclaw` (não `git pull`). Ele traz o NanoClaw original, reaplica as skills e roda os testes,
incluindo o teste do template `financas`.

## Privacidade
- Livro e extratos ficam na sua máquina; o agente vê só a pasta montada.
- As mensagens passam pelo Telegram e pela API do modelo usado pelo NanoClaw. Avalie isso antes de enviar extratos pelo chat.
- Tokens ficam no `.env` (fora do Git).

## Quem fez
Feito pelo [Canal DevPro](https://www.youtube.com/canaldevpro), sobre finanças para devs que recebem em dólar: imposto, investimento e organização automática.
Acompanhe também no Instagram [@renzoprobr](https://www.instagram.com/renzoprobr/).

Quer ajuda para montar o seu? Comente num vídeo do canal ou mande uma mensagem no Instagram.

## Licença
MIT, como o NanoClaw original. Créditos do núcleo: [qwibitai/nanoclaw](https://github.com/qwibitai/nanoclaw).
