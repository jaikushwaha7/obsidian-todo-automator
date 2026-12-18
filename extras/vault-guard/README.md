# Optional: vault-guard hook for Claude Code

The plugin itself contains only skills, so it can be listed in the Claude directory. Each skill already asks before it reads or writes your vault.

If you use **Claude Code** and want an extra, automatic check, add this hook yourself. Before Claude reads or writes a file inside an Obsidian vault (any folder with a `.obsidian` directory above the file) or a cloud-storage folder (Google Drive, OneDrive, iCloud Drive, Dropbox), Claude Code asks you first. Everything else passes through untouched. It needs Node.js, which ships with Claude Code.

1. Save `vault-guard.js` somewhere permanent, e.g. `~/.claude/hooks/vault-guard.js`.
2. Merge the `hooks` block from `hooks.json` into `~/.claude/settings.json`, replacing `/path/to/vault-guard.js` with that path.
3. Restart Claude Code.

To change which cloud folders trigger the check, edit the `CLOUD` list at the top of `vault-guard.js`.
