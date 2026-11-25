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
- **They persist:** the colours survive restarts, archiving the session that loaded the mod, new blank sessions, and deleting every copy of the mod. After a restart the default colours show for about a second, then the theme returns. Tested.
- **The copy can go:** once the colours have shown, the session copy is no longer needed, so you can delete it. Keep this repo to set them again.
- **Remove colors** (in the app's appearance settings) clears the stored colours. They do not come back on a restart or in a new session. Load the mod again as above to bring them back. Probably it deletes the stored key; not confirmed.
- **Changing options:** `dark` and `accent` are read only when the hook runs, so load the mod again after changing them.
- **Deleting a copy:** this does not reliably remove the colours. It did once, in a live session right after "Remove colors", and did not on a later repeat. The cause is not known.
- **Permanent:** to avoid depending on a session copy, install the mod as a plugin (see Install).

## Install

Run `./install.sh` once. It links two skills: `/catppuccin-cleanup` deletes the temp `dev-mods` copies after you have quit the app once, and `/catppuccin-reinit` is described next. `/catppuccin-reinit` into `~/.claude/skills`, so you can type `/catppuccin-reinit` in any session to put the colours back (it copies a fresh mod into that session, deletes old `dev-mods` copies, and loads the mod). It needs a restart of the app to show up in new sessions. The skill expects this repo at `~/Developer/catppuccin-for-claude`.

Or copy this folder into your mods folder, or load it with `claude --plugin-dir <this folder>`.

Licensed under MIT (see `LICENSE`). Colours are from the [Catppuccin palette](https://github.com/catppuccin/palette), also MIT (see `LICENSES/catppuccin.txt`).
