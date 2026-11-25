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

The colours are stored by the desktop app for the whole app, not per session or per folder. The mod sends them once, when a session that has the mod loaded starts.

- **Remove colors** (in the app's appearance settings) wipes those stored colours everywhere. The whole desktop UI falls back to the default theme, and a restart or a new session does not bring them back.
- To restore them, load the mod into a session so it sends the colours again. Tested: copying the mod folder into a session's mods folder (`~/.claude/dev-mods/<session id>/catppuccin`) brought the colours back in the desktop app straight away.
- To stop the mod for good, turn the mod off instead of using Remove colors.

## Install

Copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
