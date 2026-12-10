#!/usr/bin/env bash
# Renders the social media assets from social.html with headless Chrome and
# zips them for the press page. Run from anywhere:
#   tools/social/render.sh            # every asset
#   tools/social/render.sh x-header   # just one
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
out="$root/public/press/social"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p "$out"

# Chrome won't load web font files over file://, so render from a temporary
# copy of the template with Söhne embedded as data URLs.
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
cp "$here/social.html" "$work/social.html"
{
  for pair in "500 soehne-kraftig" "700 soehne-halbfett"; do
    read -r weight file <<<"$pair"
    printf '@font-face { font-family: "Söhne"; font-weight: %s; src: url("data:font/woff2;base64,%s") format("woff2"); }\n' \
      "$weight" "$(base64 < "$root/public/fonts/$file.woff2" | tr -d '\n')"
  done
} > "$work/fonts.css"

# name width height
assets=(
  "avatar-mountain 800 800"
  "avatar-paper 800 800"
  "x-header 1500 500"
  "linkedin-cover 1128 191"
  "facebook-cover 1640 624"
  "youtube-banner 2560 1440"
)

for row in "${assets[@]}"; do
  read -r name w h <<<"$row"
  if [[ $# -gt 0 && " $* " != *" $name "* ]]; then continue; fi
  "$chrome" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=5000 \
    --window-size="$w,$h" --screenshot="$out/lbt-$name.png" \
    "file://$work/social.html?a=$name" >/dev/null 2>&1
  echo "lbt-$name.png  ${w}×${h}"
done

# The link share card is the site's existing og:image.
cp "$root/public/og-image-3.png" "$out/lbt-share-card.png"

rm -f "$root/public/press/lbt-social-media.zip"
(cd "$out" && zip -q -X "$root/public/press/lbt-social-media.zip" lbt-*.png)
echo "public/press/lbt-social-media.zip"
