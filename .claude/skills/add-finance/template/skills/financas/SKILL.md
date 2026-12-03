---
name: financas
description: Consultar, importar ou relatar finanças do livro Beancount montado em /workspace/extra/financas. Use para qualquer pergunta sobre gastos, saldos, orçamento, investimentos, patrimônio ou importação de extratos.
---

# Finanças (Beancount)

## 1. Ambiente (primeira vez, ou se `bean-query` não existir)
O livro usa Beancount 3. O ambiente fica na área gravável do plugin e sobrevive entre conversas:

```bash
VENV=/workspace/agent/plugin-data/financas/venv
[ -x "$VENV/bin/bean-query" ] || {
  mkdir -p "$(dirname "$VENV")" && python3 -m venv "$VENV" &&
  "$VENV/bin/pip" install -q "beancount>=3" beangulp beanquery ofxparse pyyaml
}
export PATH="$VENV/bin:$PATH"
```

Se `python3` não existir, avise o humano: o grupo precisa dos pacotes `python3` e `python3-venv`
(`/add-finance`, passo de pacotes).

## 2. Regras
Leia `/workspace/extra/financas/AGENTS.md` e siga. Roteiros prontos em `/workspace/extra/financas/skills/`.

## 3. Comandos (sempre dentro de /workspace/extra/financas)

```bash
cd /workspace/extra/financas
bean-check ledger/main.beancount
bean-query ledger/main.beancount "SELECT account, CONVERT(sum(position), 'BRL') WHERE account ~ '^Expenses:' AND year = 2026 AND month = 11 GROUP BY account ORDER BY 2 DESC"
python -m reports.monthly --month 2026-11 --as-of 2026-11-20
```

Se o livro não seguir o layout do template (por exemplo, `transactions.beancount` na raiz), use o arquivo
principal que o `AGENTS.md` ou o README do livro indicar.

## 4. Gravar no livro
Só com "ok" explícito do humano, e só se a pasta estiver montada com escrita. Depois de gravar, rode `bean-check`.
Nunca faça commit nem push: isso é com o humano.
