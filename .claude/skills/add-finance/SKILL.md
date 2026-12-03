---
name: add-finance
description: Add the Serverino finance agent (Beancount ledger from the finance-as-code template) as a NanoClaw agent group, usually wired to Telegram. Triggers on "add finance", "serverino", "agente financeiro", "finance agent", "beancount agent".
---

# Add Finance Agent (Serverino)

Creates an agent group from the `financas` template shipped in this skill: a persona that answers in
Brazilian Portuguese, a `financas` skill that prepares Beancount 3 inside the container, and a paused
weekly report task. The finance rules themselves live in the ledger's own `AGENTS.md`
(template `finance-as-code`), not here.

This skill does not change core code. It copies a template, adds packages and a mount to one group,
and leaves channel wiring to the normal flow.

## Prerequisites

- A ledger repository created from `finance-as-code`, on this machine (for example `~/minhas-financas`).
  Ask the user for its absolute path and check that `AGENTS.md` and a `ledger/` (or main `.beancount`) exist.
- A channel to talk to the agent. Telegram is the intended one: run `/add-telegram` first if it is not installed.

## Apply

### 1. Copy the template into the local library

`templates/` is the install's local template library (gitignored except its README). Copy the skill's
template there, overwriting a previous copy so a re-run picks up changes:

```bash
mkdir -p templates/financas && cp -R .claude/skills/add-finance/template/. templates/financas/
```

### 2. Copy the template test and run it

```bash
cp .claude/skills/add-finance/tests/add-finance-template.test.ts src/templates/add-finance-template.test.ts
pnpm exec vitest run src/templates/add-finance-template.test.ts
```

### 3. Allow the ledger folder

Use `/manage-mounts` to add the ledger path to the mount allowlist. Default to **read-only**
(`allowReadWrite: false`): the agent answers questions and reports. Offer read-write only if the user
wants the agent to import statements and write entries after approval, and keep the allowlist limited to
the ledger folder.

### 4. Create the agent group

If a group already carries the `financas` plugin, this updates it in place instead of creating another:

```bash
ncl groups create --template financas --name "Serverino"
```

Note the group id from the output (or `ncl groups list`).

### 5. Python packages and ledger mount

Beancount 3 is installed by the agent itself on first use (inside the group's plugin data); the image only
needs Python:

```bash
ncl groups config add-package --id <group-id> --apt python3
ncl groups config add-package --id <group-id> --apt python3-venv
ncl groups config add-mount --id <group-id> --host <ledger-absolute-path> --container financas --ro
ncl groups restart --id <group-id> --rebuild
```

Use `--rw` instead of `--ro` only if step 3 granted read-write. The ledger appears at `/workspace/extra/financas`.

### 6. Wire a chat

Use `/manage-channels` to wire the agent group to a Telegram chat: a private chat with the bot, or a group
(for a group, the bot needs Group Privacy turned off in @BotFather, and an engagement mode such as a mention).

### 7. Verify

Ask in the chat: "quanto gastei este mês por categoria?". The first answer takes longer (it installs
Beancount). The weekly report task is created **paused**; activate it only if the user wants it.

## Troubleshooting

- *"python3: command not found"* in the agent: step 5 packages were not applied; re-run the `restart --rebuild`.
- *Mount missing or read-only*: check the allowlist (`/manage-mounts`); a mount outside it is blocked, and a
  read-write request under a read-only root is forced read-only.
- *pip install fails*: the container has no network egress (for example `NANOCLAW_EGRESS_LOCKDOWN=true`
  without a gateway allowing PyPI). Allow PyPI or pre-install the packages.
