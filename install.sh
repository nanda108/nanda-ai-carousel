#!/bin/sh
set -eu
src=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
root="${CODEX_HOME:-$HOME/.codex}/skills"
dest="$root/nanda-ai-carousel"
if [ -e "$dest" ] || [ -L "$dest" ]; then
 echo "Установка пропущена. Уже существует $dest" >&2
 exit 1
fi
mkdir -p "$root"
stage=$(mktemp -d "$root/.carousel.XXXXXX")
trap 'rm -rf "$stage"' EXIT
cd "$src"
cp -R SKILL.md agents references example *.mjs *.html library.json "$stage/"
test -s "$stage/SKILL.md"
mv "$stage" "$dest"
trap - EXIT
printf 'Установлено в %s. Перезапустите Codex.\n' "$dest"
