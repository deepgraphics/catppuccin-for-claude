#!/usr/bin/env bash
# Installs the /catppuccin-reinit skill by linking it into ~/.claude/skills.
# Usage: install.sh   (safe to re-run)
set -euo pipefail
REPO="$(cd -P "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
SRC="$REPO/skills/catppuccin-reinit"
DEST="$HOME/.claude/skills/catppuccin-reinit"
mkdir -p "$HOME/.claude/skills"
if [ -L "$DEST" ] && [ "$(readlink "$DEST")" = "$SRC" ]; then echo "ok: already linked"; exit 0; fi
if [ -e "$DEST" ] || [ -L "$DEST" ]; then echo "error: $DEST exists and is not this link; move it first" >&2; exit 1; fi
ln -s "$SRC" "$DEST" && echo "linked $DEST -> $SRC"
