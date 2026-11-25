---
name: catppuccin-cleanup
description: Delete the temporary Catppuccin copies in ~/.claude/dev-mods left by other sessions (never the current session's own copy). Use when the user types /catppuccin-cleanup or says the theme is on and the temp files can go.
---

Removes the temporary mod copies left by `/catppuccin-reinit`. The mod copy of the session you are in holds that session's colours, so it is never deleted from inside that session.

1. **Find this session's id** from the scratchpad path (`.../claude-501/<project>/<SESSION-ID>/scratchpad`).
2. **Ask about the restart first.** A copy is only safe to delete once the app has been quit and relaunched with that session's colours on. Deleting it earlier resets that session to default (seen 2026-11-25). Before deleting anything, ask: "Did you quit and relaunch the app after the other session's `/catppuccin-reinit`, with its colours on?" If no or unsure, delete nothing and say: "Quit and relaunch first, then run `/catppuccin-cleanup` again." If yes, continue.

3. **List `~/.claude/dev-mods/`.** Delete every folder EXCEPT `<SESSION-ID>`, and only folders that contain nothing but a `catppuccin` folder. Skip and report any other folder. Say what will be deleted in one line, then delete.
4. **Never delete this session's own folder.** Tested 2026-11-25: deleting the copy of the session you are in clears the colours, even after a quit and restart. Deleting the copy of a different session left them on. If the only copy left is this session's, say: "The last copy belongs to this session. Open a different session and type `/catppuccin-cleanup` there to remove it." Do not delete it.
5. **Confirm.** End the turn: "Temp copies deleted. Do the colours stay on?" If the user says they went default, report it as a failure and say what was deleted; `/catppuccin-reinit` brings them back.
