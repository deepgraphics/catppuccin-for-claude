---
name: catppuccin-confirm
description: Mandatory last step after /catppuccin-init. In a different session, after the app was quit and relaunched, confirm the Catppuccin colours are on permanently and delete the temporary copies in ~/.claude/dev-mods (never the current session's own copy). Use when the user types /catppuccin-confirm.
---

Run this in a session other than the one `/catppuccin-init` ran in, after the app has been quit and relaunched with the colours on. The mod copy of the session you are in holds that session's colours, so it is never deleted from inside that session.

1. **Find this session's id** from the scratchpad path (`.../claude-501/<project>/<SESSION-ID>/scratchpad`).
2. **Confirm the relaunch and the colours.** Ask: "Did you quit and relaunch the app after `/catppuccin-init`, and are the colours on in this session?" If no or unsure, delete nothing and say: "Quit and relaunch first, with the colours on, then open a different session and run `/catppuccin-confirm` again." Deleting a copy before the relaunch resets that session to default (seen 2026-11-25). If yes, continue.
3. **List `~/.claude/dev-mods/`.** Delete every folder EXCEPT `<SESSION-ID>`, and only folders that contain nothing but a `catppuccin` folder. Skip and report any other folder. Say what will be deleted in one line, then delete. If there is nothing to delete, say so and go to step 5.
4. **Never delete this session's own folder.** Tested 2026-11-25: deleting the copy of the session you are in clears the colours, even after a restart. Deleting the copy of a different session left them on. If the only copy left is this session's, say: "The last copy belongs to this session. Open a different session and type `/catppuccin-confirm` there to remove it." Do not delete it.
5. **Confirm.** End the turn: "Temp copies deleted. Do the colours stay on?" If the user says they went default, report it as a failure and say what was deleted; `/catppuccin-init` brings them back. If they stay on, say the colours are now permanent, and not to archive the session that loaded the mod.
