---
name: catppuccin-reinit
description: Re-initialize the Catppuccin desktop theme in the current session when the colours are off, and clean up old copies in ~/.claude/dev-mods. Use when the user says the theme/colours are gone, or types /catppuccin-reinit.
---

Source of truth: `/Users/deep/Developer/catppuccin-for-claude` (the mod). Never edit it here.

Steps:

1. **Find this session's id.** It is the UUID in the scratchpad path from the environment section (`.../claude-501/<project>/<SESSION-ID>/scratchpad`). Do not guess; if no scratchpad path is shown, ask the user.

2. **Clean up old copies.** In `~/.claude/dev-mods/`, delete every folder except `<SESSION-ID>`, but only if it contains nothing besides a `catppuccin` folder. Skip and report any folder with other contents. List what will be deleted in one line, then delete.

3. **Unload, in its own turn.** If `~/.claude/dev-mods/<SESSION-ID>/catppuccin` exists, delete only that subfolder (keep the session folder). Load the `plugin-authoring` skill with the Skill tool, then END THE TURN: "Mod unloaded. Send any message and I'll load it." Stop there.

4. **Load, next turn.** Copy in only `.claude-plugin/plugin.json`, `hooks/`, `LICENSE`:
   ```bash
   S=<SESSION-ID>; D=~/.claude/dev-mods/$S/catppuccin; R=/Users/deep/Developer/catppuccin-for-claude
   mkdir -p "$D/.claude-plugin"; cp "$R/.claude-plugin/plugin.json" "$D/.claude-plugin/"; cp -R "$R/hooks" "$D/"; cp "$R/LICENSE" "$D/"
   ```
   End the turn: "Mod copied; colours should come on when this turn ends." Ask the user to confirm. NEVER delete the `<SESSION-ID>` folder itself, only its `catppuccin` subfolder: after a whole-folder delete, a recreated folder is not loaded again in that session (tested, 4 failures). Never delete the copy afterwards: unloading a live mod clears the colours.

5. **This skill is an in-session reinit only.** Never suggest restarting the app: a restart is a different mechanism and tests nothing here. If the colours stay default, say it failed, and report what you saw (is there a `.claude-plugin/types/` folder in the copy? it means the engine loaded it; the `bootPlaceholderColors` value in `~/Library/Application Support/Claude/config.json`).

Tested twice on 2026-11-25 (see NOTES.md), after "Remove colors": delete the `catppuccin` subfolder in one turn, copy it back in the next turn, colours on. By design one copy stays, in the current session's folder; step 2 removes every other session's copy, so at most one `dev-mods` folder exists.
