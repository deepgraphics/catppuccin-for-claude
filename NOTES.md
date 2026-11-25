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
5. After a quit and relaunch with the colours on, `/catppuccin-cleanup` (now `/catppuccin-confirm`) deleted another session's copy in `dev-mods`. The colours stayed on in the current session, and stayed on after the user opened the session whose copy had been deleted. So once the app has been relaunched with the colours on, other sessions' copies can be deleted safely. Only the current session's own copy must stay (see 2).
6. Reported by the user (2026-11-25): archiving the session that loaded the mod resets the colours, whether done before or after a relaunch. So after a relaunch, `/catppuccin-confirm` (mandatory) is run in a new session to confirm the colours and remove the temp copies; do not archive the session that loaded the mod.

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

2026-11-25, pending test (archive): archived session `b453e9e0-…`, opened a new blank session. Colours stayed. Quit and reopened: default theme for about a second, then colours returned. Outcome: "colours stay after archiving". The working theory is not supported. Either the app holds the theme globally, or archiving does not unload the mod. Not yet told apart. Next: delete `~/.claude/dev-mods/b453e9e0-…/catppuccin/` and see whether the colours go, and whether they return after a restart.

2026-11-25, deletion tests: deleted the copy in `b453e9e0-…` (archived session): colours stayed. Deleted the old copies in `fa33340a-…` and `4127ceb9-…`, leaving no copy in any `dev-mods` folder. Restarted twice: about 1s of default colours, then the theme, on a blank session (not any session that had held the mod). Conclusion: the app stores the theme itself and restores it at launch. It does not depend on a copy in `dev-mods`. "Remove colors" clears that stored theme. Only a `session.start` run (copying the mod into a live session's folder) sets and stores it again. Deleting a copy only clears the theme when it is in the live session, because the unload clears it. Still open: whether a deleted copy in a live session also clears the stored theme for good, or only for that run.

2026-11-25, live-session repeat: copied the mod into this session's `dev-mods` folder, then deleted it. Colours stayed. Test 2 (deleting a live copy removed the colours) did not reproduce. Guess, untested: test 2 started after "Remove colors" had cleared the stored theme, so only the mod's own load held the colours and unloading removed them; today a stored theme already existed. Test 2's cause is unresolved. README "Turning it on and off" rewritten to match: the colours are stored by the app, survive restarts, archiving and deleted copies, and only "Remove colors" has cleared them. Working theory ("belongs to the loading session, lasts only while loaded") is withdrawn.

2026-11-25, where the app stores the theme: `~/Library/Application Support/Claude/config.json` has a `bootPlaceholderColors` key. Its dark entry is Catppuccin Mocha as decimal RGB: page `30,30,46` (#1e1e2e, base), sidebar `24,24,37` (#181825, mantle). Its light entry is plain white, not Latte. The file was rewritten at 00:52, matching the last restart. So the app keeps its own cache of the last drawn colours, outside this repo and `dev-mods`. Searching for hex missed it at first because it is stored as decimal. Not established: whether this cache is what paints the colours at launch or only a by-product, since the default colours show for about a second before the theme. Something else probably re-applies the theme after startup; that store was not found. The app's code was not readable from here. Untested: clearing `bootPlaceholderColors` and restarting (edits the app's own config, so ask first).

2026-11-25, where the rest of the theme is stored: the app's web storage. `~/Library/Application Support/Claude/Local Storage/leveldb/` (origin https://claude.ai) holds the key `appearance:mod-palette`: JSON with `"v":1`, `"label":"Catppuccin"` and full `light` and `dark` palettes (`gray-0` to `gray-100`, `role-accent` with hover and on variants, `danger`, `success`, `warning`, `pro`, `tooltip-bg`, the git colours). LevelDB compresses it, so a hex search misses it and only fragments are readable. This most likely explains the launch behaviour: the page loads in default colours, reads this key, then applies it (the ~1s flash). Unconfirmed: that "Remove colors" deletes this key, and when exactly the app writes it. Plugin cache checked: `catppuccin@claude-themes` and `catppuccin-accents@claude-themes` are plain terminal theme JSON with no hooks or `theme.set`, so CLI only. `skins` and `theme-examples` call `theme.set` but `skins` is not installed. No installed plugin re-applies the desktop colours. README rewritten to match.

2026-11-25, new-session test: stored theme had been reset to default (bootPlaceholderColors 25,25,25). A new session with a copy of the mod in its `dev-mods/<session id>/catppuccin/` stayed default: copying alone does nothing. Loading the `plugin-authoring` skill started the engine's watch on `dev-mods`; at turn end hot-reloading turned on (permission mode, no prompt), the mod loaded, `session.start` ran `$.theme.set`, and the colours came on. Conclusion: the mod loads only when the skill has started the watch (or a restart finds hot-reloading already enabled). Steps: copy the mod into the live session's `dev-mods` folder, load `plugin-authoring`, end the turn.

2026-11-25, /catppuccin-init test: "Remove colors", then ran the skill in the same session. Deleting and recreating the copy in one turn did not reload the mod (types files rewritten, colours stayed default); adding a comment to the copy's register.ts did not either. Deleting the copy in one turn and copying it back in the next turn worked: colours on. The engine reloads only on a change that stands at the end of a turn. The skill is now two turns: unload, then load. Not tested: a fresh session with no copy (needs only the load turn).

2026-11-25, deleting the live copy: deleted the session's whole `dev-mods/<session id>` folder with the colours on. The colours went to default, so unloading a live mod clears the theme and the copy must stay for the session's life (the stored theme alone does not keep them). Copying the mod back into a recreated session folder did not load it (no `types/` written, colours stayed default). Likely cause, untested: deleting the folder itself breaks the engine's watch on it. Never delete the `<session id>` folder, only its `catppuccin` subfolder. Skill updated; untested: a fresh session after an app restart. A permanent plugin install would remove the copy; the user said "not now".

2026-11-25, correction: the copy into the recreated session folder did load, one turn later than expected (the engine reported it after the next turn started; colours came on then). So the "broken watch" guess above is wrong. Deleting the session folder is harmless, but the load can lag by a turn. The skill's "never delete the session folder" line is unneeded; the one-turn lag is the real behaviour: if the colours are still default after the first turn, send one more message before assuming failure.

2026-11-25, correction to the correction above: the colours came on because the user restarted the app, not because of a delayed in-session load. The "mod loaded" notice came from that restart loading the copy already in `dev-mods`. The "one-turn lag" idea is withdrawn. Established: after "Remove colors", copying the mod into the live session did not load it (tried: same-turn delete and recreate, a comment edit, separate-turn delete then copy once, whole-folder delete and copy). The one separate-turn delete then copy that worked came before the folder was deleted, and is not reproduced. A restart loads the copy reliably. The skill now copies, tries the in-session load, and tells the user to restart if the colours are not on. Deleting a live copy clears the theme, so the copy stays.

2026-11-25, final recipe: deleting the `catppuccin` subfolder of a live copy clears the colours (every time), so a loaded mod must stay in `dev-mods` for the session. Reinit that works in-session, no restart: turn 1 delete the subfolder (keep the session folder), turn 2 copy the mod back; colours on (worked twice after "Remove colors"). The earlier "live copy deleted, colours stayed" result is not reproduced. The `/catppuccin-init` skill does this and deletes every other session's copy, so at most one `dev-mods` folder exists. Corrections above (broken watch, one-turn lag) are withdrawn; the recreated-folder failure (test 7) is unexplained. No `dev-mods` copy would need to stay only with a real plugin install (user: "not now").

2026-11-25, whole-folder delete breaks in-session loading: after the app restart, deleting only the `catppuccin` subfolder and copying it back next turn worked twice. Then the whole `dev-mods/<session id>` folder was deleted (at the user's request). Since then every copy into the recreated folder failed to load (no `types/` written): same-turn recreate, reloading `plugin-authoring`, subfolder delete then copy next turn, 4 failures. Likely cause (unconfirmed): the engine's registration of the folder died with the folder. Never delete the session folder. No in-session recovery found yet.

2026-11-25, why a fresh session failed: the skill loaded `plugin-authoring` only when it had a copy to delete. In "New session" there was none, so the skill copied the files without ever loading `plugin-authoring`, so the engine never watched `dev-mods` (no `types/` written). Fix: turn 1 always loads `plugin-authoring`; turn 2 copies the mod. The step order that worked at first load: copy present, load `plugin-authoring`, end turn. Not yet re-tested in "New session".

2026-11-25, confirmed: `/catppuccin-init` (turn 1 load `plugin-authoring`, turn 2 copy the mod) worked in "New session", a fresh session with no earlier copy. The recipe works from a fresh session after "Remove colors", with no restart. The original session (`461160ab-…`) stayed broken after its whole folder was deleted; not recovered.

2026-11-25, user's theory confirmed: after the user quit and reopened the app, `bootPlaceholderColors` was Mocha (30,30,46) and the copy in `dev-mods` (the "New session" one) was loaded. Deleted every folder in `dev-mods` from this other session: colours stayed on. So after a quit, the app's stored theme holds the colours and the copies can go. Earlier in the same session, deleting a live copy cleared the colours (several times); the difference is unexplained, possibly that those deletions were in the session that loaded the mod this run, or that the stored theme had not been saved yet (it is saved at quit). Practical rule: run `/catppuccin-init`, quit the app once so the app saves the theme, then the `dev-mods` copy can be deleted for good.

2026-11-25, who owns the colours: after "colours on" in 461160ab, the user quit and relaunched (app process started 01:57:04; the app wrote the Mocha boot colours at launch). `/catppuccin-cleanup` then deleted this session's own copy: colours went default. Earlier, from this session, deleting the copy of another session ("New session") after a restart left the colours on. So the copy of the session you are in holds that session's colours; a quit does not release it. Deleting other sessions' copies is safe. The "app saves the theme at quit, then copies can go" rule is wrong as stated. Cleanup now deletes every copy except the current session's, and says to run it from a different session to remove the last one. Reinit's closing message updated to match.
