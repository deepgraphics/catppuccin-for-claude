# Catppuccin for Claude

Give the Claude desktop app a soft Catppuccin look. You get light colours (Latte) in light mode, and dark colours (Mocha, Macchiato or Frappé) in dark mode.

This only changes the Claude desktop app. It doesn't change the Claude Code CLI, your terminal or your editor. Use a CLI theme plugin for those.

## How it works

You load the mod once, and the app remembers the colours. They stay through restarts and new sessions.

## Install

1. Put this folder at `~/Developer/catppuccin-for-claude`. The skills look for it there.

   ```bash
   git clone https://github.com/deepgraphics/catppuccin-for-claude ~/Developer/catppuccin-for-claude
   ```

2. Run the install script. It adds two skills, `/catppuccin-init` and `/catppuccin-confirm`. You can safely run it again.

   ```bash
   cd ~/Developer/catppuccin-for-claude && ./install.sh
   ```

3. Quit the Claude desktop app and open it again, so new sessions can see the skills.

The colours aren't on yet. Follow the steps below to turn them on.

## Turn the colours on

The colours go back to default if you archive the session that loaded them, or if that session's temporary mod copy is deleted before you reopen the app. They also go back to default if you choose "Remove colors" in the app's Appearance settings. If that happens, do the steps below again.

Go in order, and follow each message the skills show you.

**Part 1: load the colours**

1. Start a new session in the Claude desktop app.
2. Type `/catppuccin-init` and send it.
3. If the app asks "Turn on the mods Claude writes in this session?", choose yes.
4. The skill says "Watch started. Send any message and I'll load the mod." Send any message, such as "go".
5. When Claude finishes replying, the colours switch on. The skill asks "Are the colours on?" Answer yes.
6. The skill asks you to quit and reopen the app. Quit it completely, then open it again. Don't archive this session.

**Part 2: make them permanent**

7. Start a new session. The colours should already be on.
8. Type `/catppuccin-confirm` and send it.
9. The skill asks if you quit and reopened the app and the colours are on. Answer yes.
10. The skill clears out the temporary copies it lists, then asks "Do the colours stay on?" Answer yes. You're done. Keep the session from Part 1, and don't archive it.

Don't skip Part 2. It's what makes the colours last.

If the colours go back to default at any point, start again from step 1.

## Choose your colours

Want a different dark theme or accent colour? Add this to `~/.claude/settings.json`:

```json
"pluginConfigs": {
  "catppuccin": { "dark": "macchiato", "accent": "teal" }
}
```

- `dark`: `mocha` (the default), `macchiato` or `frappe`.
- `accent`: `rosewater`, `flamingo`, `pink`, `mauve` (the default), `red`, `maroon`, `peach`, `yellow`, `green`, `teal`, `sky`, `sapphire`, `blue` or `lavender`.

The mod reads these only when it loads. After you change them, do "Turn the colours on" again.

## If something goes wrong

- **The colours went back to default after the confirm step or after archiving.** You may have archived the session that loaded the colours, or run confirm before reopening the app. Do "Turn the colours on" again.
- **The colours didn't switch on in step 5.** Restarting won't help. Start a new session and run `/catppuccin-init` again.

> **Warning:** don't choose "Remove colors" in the app's Appearance settings. It wipes the colours, and reopening the app won't bring them back. You'd have to do "Turn the colours on" again from step 1.

The test results behind these steps are in `NOTES.md`.

## License

MIT (see `LICENSE`). The colours come from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
