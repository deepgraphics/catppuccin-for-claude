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

The mod sets the colours once, when it loads into a session (its `session.start` hook). The app then stores them, and they show across the whole desktop app, in every session, until you remove them.

- **Load it:** copy the mod folder into a session's mods folder, `~/.claude/dev-mods/<session id>/catppuccin`. It loads and the colours appear straight away.
- **They persist:** the colours survive restarts, archiving the session that loaded the mod, new blank sessions, and deleting every copy of the mod. After a restart the default colours show for about a second, then the theme returns. Tested.
- **Remove colors** (in the app's appearance settings) clears the stored colours. They do not come back on a restart or in a new session. Load the mod again as above to bring them back.
- **Deleting a copy:** this does not reliably remove the colours. It did once, in a live session right after "Remove colors", and did not on a later repeat. The cause is not known.
- **Permanent:** to avoid depending on a session copy, install the mod as a plugin (see Install).

## Install

Copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
