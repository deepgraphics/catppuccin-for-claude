---
name: catppuccin-reinit
description: Re-initialize the Catppuccin desktop theme in the current session when the colours are off, and clean up old copies in ~/.claude/dev-mods. Use when the user says the theme/colours are gone, or types /catppuccin-reinit.
---

Source of truth: `/Users/deep/Developer/catppuccin-for-claude` (the mod). Never edit it here.

Steps:

1. **Find this session's id.** It is the UUID in the scratchpad path from the environment section (`.../claude-501/<project>/<SESSION-ID>/scratchpad`). Do not guess; if no scratchpad path is shown, ask the user.

2. **Clean up old copies.** In `~/.claude/dev-mods/`, delete every folder except `<SESSION-ID>`, but only if it contains nothing besides a `catppuccin` folder. Skip and report any folder with other contents. List what will be deleted in one line, then delete.

3. **Install a fresh copy.** Remove `~/.claude/dev-mods/<SESSION-ID>/catppuccin` if present, then copy in only the mod files from the source: `.claude-plugin/plugin.json`, `hooks/`, plus `LICENSE`. Skip `.git`, `NOTES.md`, `README.md`, `.claude-plugin/types`.
   ```bash
   S=<SESSION-ID>; D=~/.claude/dev-mods/$S/catppuccin; R=/Users/deep/Developer/catppuccin-for-claude
   rm -rf "$D"; mkdir -p "$D/.claude-plugin"
   cp "$R/.claude-plugin/plugin.json" "$D/.claude-plugin/"; cp -R "$R/hooks" "$D/"; cp "$R/LICENSE" "$D/"
   ```

4. **Load it.** Copying alone does nothing. Load the `plugin-authoring` skill with the Skill tool; that starts the engine's watch on `dev-mods`. The mod loads when this turn ends and `session.start` sets the theme.

5. **Finish the turn** with one line: "Mod copied; colours should come on when this turn ends." Then ask the user to confirm. If they stay default, report it and check `bootPlaceholderColors` in `~/Library/Application Support/Claude/config.json`.

Tested 2026-11-25: copy plus loading `plugin-authoring` turned the colours on (see NOTES.md in the repo).
