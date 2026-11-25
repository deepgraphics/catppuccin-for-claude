---
name: catppuccin-cleanup
description: Delete the temporary Catppuccin copies in ~/.claude/dev-mods left by other sessions (never the current session's own copy). Use when the user types /catppuccin-cleanup or says the theme is on and the temp files can go.
---

Removes the temporary mod copies left by `/catppuccin-reinit`. The mod copy of the session you are in holds that session's colours, so it is never deleted from inside that session.

1. **Find this session's id** from the scratchpad path (`.../claude-501/<project>/<SESSION-ID>/scratchpad`).
2. **List `~/.claude/dev-mods/`.** Delete every folder EXCEPT `<SESSION-ID>`, and only folders that contain nothing but a `catppuccin` folder. Skip and report any other folder. Say what will be deleted in one line, then delete.
3. **Never delete this session's own folder.** Tested 2026-11-25: deleting the copy of the session you are in clears the colours, even after a quit and restart. Deleting the copy of a different session left them on. If the only copy left is this session's, say: "The last copy belongs to this session. Open a different session and type `/catppuccin-cleanup` there to remove it." Do not delete it.
4. **Confirm.** End the turn: "Temp copies deleted. Do the colours stay on?" If the user says they went default, report it as a failure and say what was deleted; `/catppuccin-reinit` brings them back.
