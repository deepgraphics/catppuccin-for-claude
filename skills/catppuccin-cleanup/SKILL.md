---
name: catppuccin-cleanup
description: After /catppuccin-reinit and an app quit, delete the temporary Catppuccin copies in ~/.claude/dev-mods once the app has saved the theme. Use when the user types /catppuccin-cleanup or says the theme is on and the temp files can go.
---

Removes the temporary mod copies left by `/catppuccin-reinit`. Only safe after the app has saved the theme (it saves at quit).

1. **Check the theme was saved.** Read `bootPlaceholderColors.dark.page` in `~/Library/Application Support/Claude/config.json`. Saved means red 30, green 30, blue 46 (Catppuccin Mocha; other flavours: base colour of the chosen flavour). If it reads 25,25,25 (default), STOP: tell the user the app has not saved the theme yet, the copies must stay, and nothing was deleted. Do not suggest ways to force a save.
2. **List `~/.claude/dev-mods/`.** Delete only folders that contain nothing but a `catppuccin` folder. Skip and report any other folder. Say what will be deleted in one line, then delete.
3. **Confirm.** End the turn: "Temp copies deleted. Do the colours stay on?" If the user says the colours went default, report it as a failure and say what was deleted; `/catppuccin-reinit` brings them back.
