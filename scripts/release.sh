#!/usr/bin/env bash
set -euo pipefail
version=$(node -p 'require("./package.json").version')
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || exit 1
tag="v$version"
case "$GITHUB_REF" in
  refs/heads/main)
    previous=$(git show HEAD^:package.json | node -p 'JSON.parse(require("node:fs").readFileSync(0,"utf8")).version')
    [[ "$previous" != "$version" ]] || exit 0
    ;;
  refs/tags/v*) [[ "$GITHUB_REF" == "refs/tags/$tag" ]] || exit 1 ;;
  *) exit 0 ;;
esac

if gh release view "$tag" >/dev/null 2>&1; then
  echo "Skipping existing release $tag"
  exit 0
fi
# Never attach a different commit's build to an existing tag.
if git rev-parse --verify --quiet "refs/tags/$tag" >/dev/null; then
  [[ "$(git rev-list -n 1 "$tag")" == "$(git rev-parse HEAD)" ]] || exit 1
fi
gh release create "$tag" --target "$(git rev-parse HEAD)" \
  --title "ChessBinder $version" \
  --notes "Open ChessBinder.html for the complete offline suite or ChessViewer.html for the standalone reader. Extract ChessBinder-Samples.zip to try the London System game (.pgn), study (.cbpgn) and lesson (.cbmd)." \
  dist/ChessBinder.html dist/ChessViewer.html dist/ChessBinder-Samples.zip
