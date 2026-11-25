# Notes: how the theme loads and what "Remove colors" does

Hand-over notes for a new agent session. Written 2026-11-25. Update the "Test log" at the bottom as results come in.

## The question

The desktop app shows a "Remove colors" button ("A mod set the colors. To change them, turn off the mod…"). After it was clicked, the whole desktop UI went to the default theme and the colours did not come back after an app restart or a plain new session. Earlier explanations ("only this session", "only this repo folder") were wrong. This file records what has actually been shown.

## How the mod works (from the code)

- `hooks/register.ts` calls `$.theme.set(...)` once, inside its `session.start` hook. It stores nothing, never calls `$.theme.clear()`, and has no `$.store` or `$.state`.
- Nothing in this repo makes the colours persist, replay at launch, or react to "Remove colors". That is engine and app behaviour.
- The engine types (`.claude-plugin/types/claude-code/index.d.ts`, around line 3349, git-ignored, written when a mod loads) say: one theme per session, whichever plugin set it; "display only: `--resume` brings none back and a plugin that unloads takes its own with it, so set it at `session.start`"; `$.theme.clear()` wipes the standing theme whichever plugin set it.
- The user's other theme plugins (`catppuccin@claude-themes`, `catppuccin-accents@claude-themes` in `~/.claude/settings.json`) only affect the CLI. This repo's mod is the only one that themes the desktop app.

## How the mod gets loaded in the desktop app

Session mods live in `~/.claude/dev-mods/<session id>/<mod name>/` (the folder name is the Claude Code session id). With hot-reloading on (the permission mode turned it on, or the app asks "Turn on the mods Claude writes in this session?"), writing a mod there loads it when the turn ends and runs `session.start`.

To load it into a session, copy `.claude-plugin/` and `hooks/` from this repo (not `.claude-plugin/types/`) into `~/.claude/dev-mods/<session id>/catppuccin/`. The session id is in the scratchpad path of the session's environment.

## Tested results (2026-11-25)

1. After "Remove colors", copying the mod into the current session's folder brought the colours back straight away.
2. Deleting that copy made the colours vanish. Copying it back restored them.
3. When the copy was deleted, older copies in `fa33340a-…` and `4127ceb9-…` were still on disk and did not hold the theme, so they are not loaded.
4. The user clicked "+ New", then quit the app. On reopening, the default theme showed for about a second, then the colours appeared, in a new blank session. No new folder was created in `dev-mods` for that session. So the colours came from the earlier session's loaded mod, not a copy of its own.

## Working theory (not yet proven)

The colours show across the whole desktop app but belong to the session that loaded the mod, and last only while that mod stays loaded. "Remove colors" clears the theme but leaves the mod loaded, and nothing sets the colours again until a load runs `session.start`. A new session on its own does not load the mod.

The loading session at the time of writing was `b453e9e0-a677-41f1-b392-0f0501fbe98d`.

## The pending test

1. Archive the session that loaded the mod (sidebar, right-click, Archive).
2. Look at the app, then open a new blank session. Theory predicts the colours go and stay gone.
3. Unarchive that session. See whether the colours return.

Reading the results:
- Colours vanish, then return on unarchive: theory holds.
- Colours stay after archiving: something else holds the theme (likely the app storing it globally); the theory is wrong.
- Colours vanish and don't return on unarchive: the mod needs a fresh load each time; still consistent.

If the colours are gone and need restoring, copy the mod into a live session's `dev-mods/<session id>/catppuccin/` folder as above.

## Other open items

- A permanent install (this repo as a marketplace, `/plugin install catppuccin --marketplace <owner>/<repo>`) would remove the dependency on a session copy. Offered, the user said "not now".
- `claude --plugin-dir <this folder>` is untested for the desktop app (a terminal session draws no theme).
- The README's "Turning it on and off" section matches the tested results above. Update it with the pending test's outcome.
- The repo is private: https://github.com/deepgraphics/catppuccin-for-claude. Commits use the GitHub no-reply address (the account blocks pushes that expose the real email).

## Test log

(add results here)
