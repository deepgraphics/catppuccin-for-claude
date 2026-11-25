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

The colours only show while the mod is loaded. The mod sends them when it loads, and the app drops them when the mod is unloaded.

- **Tested:** copying the mod folder into a session's mods folder (`~/.claude/dev-mods/<session id>/catppuccin`) loads it and the colours appear straight away. Deleting that copy unloads it and the colours vanish.
- **Remove colors** (in the app's appearance settings) clears the colours for the whole desktop app. A restart or a plain new session does not bring them back, so load the mod again as above.
- To stop the mod for good, remove or turn off the mod instead of using Remove colors.
- Not tested: whether a mod loaded for one session keeps its colours in other sessions, and how a permanent install (via a marketplace) behaves.

## Install

Copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
