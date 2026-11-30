#!/usr/bin/env bash
# Publish an Android APK from EAS as a GitHub release, so the site's "Download for Android" button
# (releases/latest/download/cutoff-android.apk) serves it. Optionally updates the size/version line on the site.
#
# Usage:
#   pnpm release:android                 # latest finished Android build, version from the build
#   pnpm release:android <build-id>      # a specific EAS build
#   pnpm release:android --build         # run a new EAS preview build first, then release it
#   Add --dry-run to see what would happen without uploading or editing anything.
#
# Needs: eas (logged in), gh (logged in), jq, curl. App project: $CUTOFF_APP_DIR (default ../cutoff).
set -euo pipefail

REPO="marklouisALTER/cutoff-landing-page"
ASSET="cutoff-android.apk"
PROFILE="preview"
SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="${CUTOFF_APP_DIR:-$SITE_DIR/../cutoff}"
CONTENT="$SITE_DIR/src/content/site.ts"

build_id=""
new_build=false
dry_run=false
for arg in "$@"; do
  case "$arg" in
    --build) new_build=true ;;
    --dry-run) dry_run=true ;;
    -h|--help) sed -n '2,12p' "$0"; exit 0 ;;
    -*) echo "Unknown option: $arg" >&2; exit 1 ;;
    *) build_id="$arg" ;;
  esac
done

die() { echo "✗ $*" >&2; exit 1; }
step() { echo "→ $*"; }

for tool in eas gh jq curl shasum; do
  command -v "$tool" >/dev/null || die "$tool is not installed"
done
gh auth status >/dev/null 2>&1 || die "gh is not logged in (run: gh auth login)"
[ -d "$APP_DIR" ] || die "App project not found at $APP_DIR (set CUTOFF_APP_DIR)"

cd "$APP_DIR"

if $new_build; then
  step "Starting a new EAS $PROFILE build (this takes a while)…"
  build_json="$(eas build -p android --profile "$PROFILE" --wait --json --non-interactive)"
  build="$(jq '.[0]' <<<"$build_json")"
elif [ -n "$build_id" ]; then
  step "Looking up build $build_id…"
  build="$(eas build:view "$build_id" --json)"
else
  step "Looking up the latest finished Android build…"
  build="$(eas build:list --platform android --status finished --limit 1 --json --non-interactive | jq '.[0]')"
fi

[ "$build" != "null" ] && [ -n "$build" ] || die "No build found"
id="$(jq -r '.id' <<<"$build")"
status="$(jq -r '.status' <<<"$build")"
url="$(jq -r '.artifacts.buildUrl // empty' <<<"$build")"
version="$(jq -r '.appVersion // empty' <<<"$build")"
profile="$(jq -r '.buildProfile // empty' <<<"$build")"

[ "$status" = "FINISHED" ] || die "Build $id is $status, not FINISHED"
[[ "$url" == *.apk ]] || die "Build $id has no APK (got: ${url:-nothing}). Use a profile that builds an APK."
[ -n "$version" ] || die "Build $id has no app version"

tag="android-v$version"
existing="$(gh release list --repo "$REPO" --limit 100 --json tagName --jq '.[].tagName' | grep -E "^android-v${version//./\\.}($|-)" || true)"
[ -z "$existing" ] || die "v$version is already released ($existing). Bump the version in the app (app.json) and build again."

if $dry_run; then
  step "Dry run: would download build $id (v$version, $profile) and create release $tag on $REPO."
  exit 0
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
file="$tmp/$ASSET"

step "Downloading build $id (v$version, $profile), about a minute…"
curl -fsSL -o "$file" "$url" || die "Download failed: $url"
head -c 2 "$file" | grep -q "PK" || die "Download is not an APK (zip) file"

bytes="$(wc -c <"$file" | tr -d ' ')"
mb="$(( (bytes + 500000) / 1000000 ))"
sha="$(shasum -a 256 "$file" | cut -d' ' -f1)"
echo "   $mb MB · SHA-256 $sha"

notes="Android build of Cutoff $version (EAS build $id, profile $profile).

Install: download $ASSET on your phone, open it, and allow installs from your browser when Android asks.

SHA-256: $sha"

step "Creating GitHub release $tag…"
gh release create "$tag" "$file" --repo "$REPO" --title "Cutoff for Android $version ($profile)" --notes "$notes" --latest

step "Checking the site's download link…"
link="https://github.com/$REPO/releases/latest/download/$ASSET"
served="$(curl -sIL "$link" | awk 'tolower($1)=="content-length:"{v=$2} END{gsub("\r","",v); print v}')"
[ "$served" = "$bytes" ] || die "The latest link serves $served bytes, expected $bytes. Check the release on GitHub."
echo "   $link → $mb MB ✓"

step "Updating the size/version line on the site…"
sed -i '' -E "s|apkMeta: \"[^\"]*\"|apkMeta: \"APK · $mb MB · v$version $profile\"|" "$CONTENT"
grep -n "apkMeta" "$CONTENT"

echo
echo "✓ Released $tag. The download button already serves it."
echo "  To update the size/version text on the site, commit and push:"
echo "    git -C \"$SITE_DIR\" commit -am \"Android $version\" && git -C \"$SITE_DIR\" push"
