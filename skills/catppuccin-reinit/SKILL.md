---
name: catppuccin-reinit
description: Re-initialize the Catppuccin desktop theme in the current session when the colours are off, and clean up old copies in ~/.claude/dev-mods. Use when the user says the theme/colours are gone, or types /catppuccin-reinit.
---

Source of truth: `/Users/deep/Developer/catppuccin-for-claude` (the mod). Never edit it here.

Steps:

1. **Find this session's id.** It is the UUID in the scratchpad path from the environment section (`.../claude-501/<project>/<SESSION-ID>/scratchpad`). Do not guess; if no scratchpad path is shown, ask the user.

2. **Clean up old copies.** In `~/.claude/dev-mods/`, delete every folder except `<SESSION-ID>`, but only if it contains nothing besides a `catppuccin` folder. Skip and report any folder with other contents. List what will be deleted in one line, then delete.

3. **Unload first, in its own turn.** The engine reloads only on a change that stands at the end of a turn. Deleting and recreating the copy in one turn (or editing it) did NOT reload it. If `~/.claude/dev-mods/<SESSION-ID>/catppuccin` exists, delete it, then load the `plugin-authoring` skill with the Skill tool (it starts the watch; skip if already loaded), and END THE TURN with: "Mod unloaded. Send any message and I'll load it fresh." Stop there.

4. **Load it, next turn.** When the user replies (if the copy was already absent, start here), copy in only the mod files: `.claude-plugin/plugin.json`, `hooks/`, `LICENSE`. Skip `.git`, `NOTES.md`, `README.md`, `.claude-plugin/types`.
   ```bash
   S=<SESSION-ID>; D=~/.claude/dev-mods/$S/catppuccin; R=/Users/deep/Developer/catppuccin-for-claude
   mkdir -p "$D/.claude-plugin"; cp "$R/.claude-plugin/plugin.json" "$D/.claude-plugin/"; cp -R "$R/hooks" "$D/"; cp "$R/LICENSE" "$D/"
   ```
   Then load the `plugin-authoring` skill with the Skill tool (a no-op if already loaded; it starts the watch in a fresh session). Never delete the whole `<SESSION-ID>` folder, only its `catppuccin` subfolder: deleting the folder kills the engine's watch and later copies are never loaded.
   End the turn with one line: "Mod copied; colours should come on when this turn ends." Ask the user to confirm.

5. **If still default**, report it and check `bootPlaceholderColors` in `~/Library/Application Support/Claude/config.json`.

Tested 2026-11-25 (see NOTES.md in the repo): unload in one turn, copy in the next turn, colours on. Same-turn delete and recreate did not work.
