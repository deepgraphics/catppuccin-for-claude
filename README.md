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

The mod sets the colours once, when it loads into a session (its `session.start` hook). They show across the whole desktop app, but they belong to the session that loaded the mod and last only while the mod stays loaded.

- **Load it:** copy the mod folder into a session's mods folder, `~/.claude/dev-mods/<session id>/catppuccin`. It loads and the colours appear straight away.
- **Unload it:** deleting that copy unloads the mod and the colours vanish. Tested.
- **Remove colors** (in the app's appearance settings) clears the colours but leaves the mod loaded, and nothing sets them again. Load the mod again as above to bring them back.
- **New sessions** show the colours while a session with the mod loaded is still open. A new session on its own does not load the mod.
- **Not tested:** what happens to the colours when the session that loaded the mod is closed. Expect them to go.
- **Permanent:** for colours that come back by themselves, install the mod as a plugin (see Install) instead of using a session copy.

## Install

Copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
