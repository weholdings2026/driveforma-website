#!/usr/bin/env bash
set -euo pipefail

release_url="https://github.com/weholdings2026/driveforma-website/releases/download/v165/DriveForma-deploy-v165.zip"
release_sha256="92c7225bb4df16cf25360cead54deb7d135488bfb9fa4e3e770845e476a33f11"
release_tmp="$(mktemp -d)"
trap 'rm -rf "$release_tmp"' EXIT
archive="$release_tmp/website.zip"
curl --fail --location --retry 3 --output "$archive" "$release_url"
if command -v sha256sum >/dev/null 2>&1; then
  printf '%s  %s\n' "$release_sha256" "$archive" | sha256sum --check -
else
  printf '%s  %s\n' "$release_sha256" "$archive" | shasum -a 256 --check -
fi
mkdir "$release_tmp/v165"
unzip -q "$archive" -d "$release_tmp/v165"
python3 website_v166_patch.py --source "$release_tmp/v165" --output "$release_tmp/v166"
python3 website_v167_patch.py --source "$release_tmp/v166" --output "$release_tmp/v167"
python3 website_v168_patch.py --source "$release_tmp/v167" --output "$release_tmp/v168"
python3 website_v170_patch.py --source "$release_tmp/v168" --output "$release_tmp/v170"
python3 website_v171_patch.py --source "$release_tmp/v170" --output "$release_tmp/v171"
python3 apply_website_update.py --source "$release_tmp/v171" --output "$release_tmp/public" --release website-updates/v172
python3 retire_legacy_website_content.py --output "$release_tmp/public" --manifest website-updates/v172/manifest.json
python3 website_v173_enquiry.py --public "$release_tmp/public" --overlay website-updates/v173
python3 website_v173_enquiry.py --public "$release_tmp/public" --overlay website-updates/v174
python3 website_v173_enquiry.py --public "$release_tmp/public" --overlay website-updates/v175
python3 website_v173_enquiry.py --public "$release_tmp/public" --overlay website-updates/v176
final="$release_tmp/v177"
python3 apply_website_update.py --source "$release_tmp/public" --output "$final" --release website-updates/v177
previous="$final"
final="$release_tmp/v178"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v178
previous="$final"
final="$release_tmp/v179"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v179
previous="$final"
final="$release_tmp/v180"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v180
previous="$final"
final="$release_tmp/v181"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v181
previous="$final"
final="$release_tmp/v182"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v182
previous="$final"
final="$release_tmp/v183"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v183
previous="$final"
final="$release_tmp/v184"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v184
previous="$final"
final="$release_tmp/v185"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v185
previous="$final"
final="$release_tmp/v186"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v186
previous="$final"
final="$release_tmp/v187"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v187
previous="$final"
final="$release_tmp/v188"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v188
previous="$final"
final="$release_tmp/v189"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v189
previous="$final"
final="$release_tmp/v190"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v190
previous="$final"
final="$release_tmp/v191"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v191
previous="$final"
final="$release_tmp/v192"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v192
previous="$final"
final="$release_tmp/v193"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v193
previous="$final"
final="$release_tmp/v194"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v194
previous="$final"
final="$release_tmp/v195"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v195
previous="$final"
final="$release_tmp/v196"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v196
previous="$final"
final="$release_tmp/v197"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v197
previous="$final"
final="$release_tmp/v198"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v198
previous="$final"
final="$release_tmp/v199"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v199
previous="$final"
final="$release_tmp/v200"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v200
previous="$final"
final="$release_tmp/v201"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v201
previous="$final"
final="$release_tmp/v202"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v202
previous="$final"
final="$release_tmp/v206"
python3 apply_website_update.py --source "$previous" --output "$final" --release website-updates/v206
test -s "$final/drive-footer-v206.css"
test ! -e "$final/roi-v202.js"
test -s "$final/workflow-v202.css"
test -s "$final/plans-v197.css"
test -s "$final/plans-v195.css"
test -s "$final/plans-v192.css"
test -s "$final/revision-assets-v22/inventory-cls53-interior.webp"
test -s "$final/brand-assets/drive-product-dark.svg"
test -s "$final/plans-v191.css"
test -s "$final/plans-v190.css"
test -s "$final/plans-v188.css"
test -s "$final/pricing.html"
test -s "$final/plans-v187.css"
test -s "$final/plans-v187.js"
test -s "$final/teams-closing-v108.css"
test -s "$final/dealer-pricing-v185.css"
test -s "$final/marketplace-v184.js"
test -s "$final/marketplace-v184.css"
test -s "$final/index.html"
test -s "$final/navigation-v63.css"
test -s "$final/navigation-v63.js"
test -s "$final/walkthrough-button.css"
test -s "$final/brand-assets/walkthrough-lettering.svg"
test -s "$final/video-preview/driveforma-owner-film-loop.mp4"
test -s "$final/luxury-examples-v177/bmw-m5.webp"
# Only the guide is public. A separate workspace is created at build time.
cp website-updates/v207/drive-footer-v207.css "$final/"
python3 lane/publish.py "$final"
rm -rf -- public
mv "$final" public
printf 'DriveForma marketing website v207 ready.\n'
