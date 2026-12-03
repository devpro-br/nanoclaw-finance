# Remove Finance Agent

Reverses `/add-finance`. Ask before deleting the agent group: its chats and memory go with it.

1. Unwire its chats with `/manage-channels`.
2. Delete the group: `ncl groups delete --id <group-id>` (find it with `ncl groups list`).
3. Remove the ledger path from the mount allowlist with `/manage-mounts`.
4. Delete the copied files:
   ```bash
   rm -rf templates/financas
   rm -f src/templates/add-finance-template.test.ts
   ```

The ledger repository is never touched.
