---
name: catppuccin-reinit
description: Re-initialize the Catppuccin desktop theme in the current session when the colours are off, and clean up old copies in ~/.claude/dev-mods. Use when the user says the theme/colours are gone, or types /catppuccin-reinit.
---

Source of truth: `/Users/deep/Developer/catppuccin-for-claude` (the mod). Never edit it here.

Steps:

1. **Find this session's id.** It is the UUID in the scratchpad path from the environment section (`.../claude-501/<project>/<SESSION-ID>/scratchpad`). Do not guess; if no scratchpad path is shown, ask the user.

2. **Clean up old copies.** In `~/.claude/dev-mods/`, delete every folder except `<SESSION-ID>`, but only if it contains nothing besides a `catppuccin` folder. Skip and report any folder with other contents. List what will be deleted in one line, then delete.

3. **Install a fresh copy.** Copy in only the mod files: `.claude-plugin/plugin.json`, `hooks/`, `LICENSE`. Skip `.git`, `NOTES.md`, `README.md`, `.claude-plugin/types`. Never delete the copy afterwards: unloading a live mod clears the colours, so it must stay for the session's life.
   ```bash
   S=<SESSION-ID>; D=~/.claude/dev-mods/$S/catppuccin; R=/Users/deep/Developer/catppuccin-for-claude
   rm -rf "$D"; mkdir -p "$D/.claude-plugin"; cp "$R/.claude-plugin/plugin.json" "$D/.claude-plugin/"; cp -R "$R/hooks" "$D/"; cp "$R/LICENSE" "$D/"
   ```

4. **Try the in-session load.** Load the `plugin-authoring` skill with the Skill tool (starts the engine's watch), then end the turn with one line: "Mod copied. If the colours are not on after this turn, restart the app." Do not claim it worked.

5. **Restart is the reliable path.** A copy in the session's `dev-mods` folder loads when the app restarts (tested). The in-session load worked on a first run but NOT after "Remove colors" (tested). After a restart, if still default, check `bootPlaceholderColors` in `~/Library/Application Support/Claude/config.json`.

Tested 2026-11-25 (see NOTES.md in the repo).
