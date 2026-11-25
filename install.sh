#!/usr/bin/env bash
# Installs the /catppuccin-reinit and /catppuccin-cleanup skills by linking them into ~/.claude/skills.
# Usage: install.sh   (safe to re-run)
set -euo pipefail
REPO="$(cd -P "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
mkdir -p "$HOME/.claude/skills"
rc=0
for SRC in "$REPO"/skills/*/; do
  SRC="${SRC%/}"; DEST="$HOME/.claude/skills/$(basename "$SRC")"
  if [ -L "$DEST" ] && [ "$(readlink "$DEST")" = "$SRC" ]; then echo "ok: $(basename "$SRC") already linked"; continue; fi
  if [ -e "$DEST" ] || [ -L "$DEST" ]; then echo "error: $DEST exists and is not this link; move it first" >&2; rc=1; continue; fi
  ln -s "$SRC" "$DEST" && echo "linked $DEST -> $SRC"
done
exit $rc
