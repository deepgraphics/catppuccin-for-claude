# Catppuccin theme mod for Claude

A theme mod for the Claude desktop and mobile apps, using the Catppuccin palette. Latte is used in light mode, and Mocha, Macchiato or Frappé in dark mode. The terminal and editors draw no theme.

## Options

Set these under `pluginConfigs` in `~/.claude/settings.json`:

```json
"pluginConfigs": {
  "catppuccin": { "dark": "macchiato", "accent": "teal" }
}
```

- `dark`: `mocha` (default), `macchiato` or `frappe`.
- `accent`: `rosewater`, `flamingo`, `pink`, `mauve` (default), `red`, `maroon`, `peach`, `yellow`, `green`, `teal`, `sky`, `sapphire`, `blue` or `lavender`.

## Turning it on and off

The mod sets the colours once, when it loads into a session (its `session.start` hook). The app then stores the palette itself, in its own web storage (`~/Library/Application Support/Claude/Local Storage`, key `appearance:mod-palette`), and applies it at every launch. Nothing in this repo restores it.

- **Load it:** copy the mod folder into a session's mods folder, `~/.claude/dev-mods/<session id>/catppuccin`. It loads, `session.start` runs and the colours appear straight away.
- **They persist:** the colours survive restarts, archiving the session that loaded the mod, new blank sessions, and deleting the copies from other sessions. After a restart the default colours show for about a second, then the theme returns. Tested.
- **Other copies can go:** quit and relaunch the app with the colours on, then the copies left by other sessions can be deleted. Run `/catppuccin-cleanup` to do it. Keep this repo to set the colours again.
- **Remove colors** (in the app's appearance settings) clears the stored colours. They do not come back on a restart or in a new session. Load the mod again as above to bring them back. Probably it deletes the stored key; not confirmed.
- **Changing options:** `dark` and `accent` are read only when the hook runs, so load the mod again after changing them.
- **Never delete the current session's copy:** doing so clears the colours, even after a restart (tested). Deleting a different session's copy after a relaunch leaves them on (tested). `/catppuccin-cleanup` skips the current session's copy for this reason; to remove it, run the skill from a different session.
- **Permanent:** to avoid depending on a session copy, install the mod as a plugin (see Install).

## Install

Run `./install.sh` once. It links two skills into `~/.claude/skills`. Restart the app so new sessions see them. They expect this repo at `~/Developer/catppuccin-for-claude`.

- `/catppuccin-reinit` puts the colours back in the current session. It copies a fresh mod into that session's `dev-mods` folder and loads it.
- `/catppuccin-cleanup` deletes the temp copies in `dev-mods` left by other sessions. Quit and relaunch the app with the colours on first. It never deletes the current session's copy.

Or copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
