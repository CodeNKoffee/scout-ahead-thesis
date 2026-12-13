#!/usr/bin/env bash
# Publishes docs/wiki/*.md to the GitHub wiki. Edits made on the website are overwritten,
# so make all changes in docs/wiki/. The wiki must have at least one page saved in the browser first.
set -euo pipefail
repo_root="$(cd "$(dirname "$0")/.." && pwd)"
wiki_url="https://github.com/CodeNKoffee/scout-ahead-thesis.wiki.git"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone --quiet "$wiki_url" "$tmp"
find "$tmp" -maxdepth 1 -name '*.md' -delete
cp "$repo_root"/docs/wiki/*.md "$tmp"/
sha="$(git -C "$repo_root" rev-parse --short HEAD)"
cd "$tmp"
git add -A
if git diff --cached --quiet; then echo "Wiki already up to date."; exit 0; fi
git commit --quiet -m "Sync wiki from docs/wiki at $sha"
git push --quiet origin HEAD
echo "Wiki published from $sha."
