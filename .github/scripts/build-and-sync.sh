#!/usr/bin/env bash
set -euo pipefail

SLUG_REGEX='^[a-z0-9][a-z0-9-]{1,40}$'
ZERO_SHA='0000000000000000000000000000000000000000'

REPO_ROOT="$(git rev-parse --show-toplevel)"
HEAD_SHA="$(git rev-parse HEAD)"
REPO_OWNER="${REPO_OWNER:-chudsite}"
REPO_NAME="${REPO_NAME:-chudsite}"
EVENT_NAME="${EVENT_NAME:-push}"
INPUT_SLUGS="${INPUT_SLUGS:-}"
GITHUB_BEFORE_SHA="${GITHUB_BEFORE_SHA:-}"
DRY_RUN="${DRY_RUN:-false}"

REPO_OWNER_LOWER="$(printf '%s' "$REPO_OWNER" | tr '[:upper:]' '[:lower:]')"
REPO_NAME_LOWER="$(printf '%s' "$REPO_NAME" | tr '[:upper:]' '[:lower:]')"

# Determine base URL prefix:
# - Custom domain (CNAME) or <owner>.github.io -> ""  (sites live at /<slug>/)
# - Project Pages repo (e.g. chudsite/chudsite) -> "/<repo>" (sites live at /<repo>/<slug>/)
if [ -f "$REPO_ROOT/CNAME" ] && [ -s "$REPO_ROOT/CNAME" ]; then
  CUSTOM_DOMAIN="$(head -n 1 "$REPO_ROOT/CNAME" | tr -d '[:space:]')"
  SITE_PREFIX=""
  PUBLIC_ORIGIN="https://${CUSTOM_DOMAIN}"
elif [ "$REPO_NAME_LOWER" = "${REPO_OWNER_LOWER}.github.io" ]; then
  SITE_PREFIX=""
  PUBLIC_ORIGIN="https://${REPO_OWNER_LOWER}.github.io"
else
  SITE_PREFIX="/${REPO_NAME}"
  PUBLIC_ORIGIN="https://${REPO_OWNER_LOWER}.github.io/${REPO_NAME}"
fi

echo "Repository: ${REPO_OWNER}/${REPO_NAME}"
echo "Public origin: ${PUBLIC_ORIGIN}"
echo "Base path prefix: '${SITE_PREFIX}'"

PAGES_DIR="$(mktemp -d)"
TEMP_DIRS=("$PAGES_DIR")

cleanup() {
  git -C "$REPO_ROOT" worktree remove --force "$PAGES_DIR" >/dev/null 2>&1 || true
  if [ "${#TEMP_DIRS[@]}" -gt 0 ]; then
    for d in "${TEMP_DIRS[@]}"; do
      rm -rf "$d" >/dev/null 2>&1 || true
    done
  fi
}
trap cleanup EXIT

HAS_GH_PAGES="false"
if [ "$DRY_RUN" != "true" ] && git -C "$REPO_ROOT" ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
  HAS_GH_PAGES="true"
  git -C "$REPO_ROOT" fetch origin gh-pages:refs/remotes/origin/gh-pages --depth=1
  git -C "$REPO_ROOT" worktree add -B gh-pages "$PAGES_DIR" origin/gh-pages
elif git -C "$REPO_ROOT" show-ref --verify --quiet refs/heads/gh-pages; then
  HAS_GH_PAGES="true"
  git -C "$REPO_ROOT" worktree add "$PAGES_DIR" gh-pages
else
  git -C "$REPO_ROOT" worktree add --detach "$PAGES_DIR" "$HEAD_SHA"
  git -C "$PAGES_DIR" checkout --orphan gh-pages
  git -C "$PAGES_DIR" rm -rf --ignore-unmatch . >/dev/null 2>&1 || true
  git -C "$PAGES_DIR" clean -fdx >/dev/null 2>&1 || true
fi

# Determine the last successfully deployed commit SHA
DIFF_BASE=""
if [ -f "$PAGES_DIR/.last-deployed-sha" ]; then
  CANDIDATE_SHA="$(tr -d '[:space:]' < "$PAGES_DIR/.last-deployed-sha")"
  if [ -n "$CANDIDATE_SHA" ] && git -C "$REPO_ROOT" cat-file -e "${CANDIDATE_SHA}^{commit}" 2>/dev/null; then
    DIFF_BASE="$CANDIDATE_SHA"
  fi
fi

if [ -z "$DIFF_BASE" ] && [ -n "$GITHUB_BEFORE_SHA" ] && [ "$GITHUB_BEFORE_SHA" != "$ZERO_SHA" ]; then
  if git -C "$REPO_ROOT" cat-file -e "${GITHUB_BEFORE_SHA}^{commit}" 2>/dev/null; then
    DIFF_BASE="$GITHUB_BEFORE_SHA"
  fi
fi

# Collect target slugs
RAW_SLUGS=()
FULL_REBUILD="false"

collect_all_slugs() {
  if [ -d "$REPO_ROOT/sites" ]; then
    for dir in "$REPO_ROOT"/sites/*; do
      [ -d "$dir" ] || continue
      RAW_SLUGS+=("$(basename "$dir")")
    done
  fi
  for dir in "$PAGES_DIR"/*; do
    [ -d "$dir" ] || continue
    RAW_SLUGS+=("$(basename "$dir")")
  done
}

if [ "$EVENT_NAME" = "workflow_dispatch" ] && [ -n "$INPUT_SLUGS" ] && [ "$INPUT_SLUGS" != "ALL" ]; then
  echo "Manual rebuild requested for slugs: ${INPUT_SLUGS}"
  IFS=',' read -r -a MANUAL_SLUGS <<< "$INPUT_SLUGS"
  for s in "${MANUAL_SLUGS[@]}"; do
    trimmed="$(printf '%s' "$s" | tr -d '[:space:]')"
    [ -n "$trimmed" ] && RAW_SLUGS+=("$trimmed")
  done
elif [ "$HAS_GH_PAGES" = "false" ] || [ "$EVENT_NAME" = "workflow_dispatch" ] || [ -z "$DIFF_BASE" ]; then
  echo "Running full rebuild (initial deploy, manual ALL, or no prior deploy SHA)."
  FULL_REBUILD="true"
  collect_all_slugs
else
  # If deploy pipeline or CNAME changed, rebuild everything so BASE_PATH stays consistent
  if git -C "$REPO_ROOT" diff --name-only "$DIFF_BASE" "$HEAD_SHA" -- \
      .github/workflows/deploy.yml .github/scripts/build-and-sync.sh CNAME | grep -q .; then
    echo "Pipeline or CNAME changed since ${DIFF_BASE}; running full rebuild."
    FULL_REBUILD="true"
    collect_all_slugs
  else
    echo "Computing changed slugs between ${DIFF_BASE} and ${HEAD_SHA}..."
    while IFS= read -r path; do
      [ -n "$path" ] || continue
      slug="${path#sites/}"
      slug="${slug%%/*}"
      [ -n "$slug" ] && RAW_SLUGS+=("$slug")
    done < <(git -C "$REPO_ROOT" diff --name-only "$DIFF_BASE" "$HEAD_SHA" -- sites/)
  fi
fi

# Validate and deduplicate slugs
SLUGS=()
if [ "${#RAW_SLUGS[@]}" -gt 0 ]; then
  while IFS= read -r slug; do
    [ -n "$slug" ] || continue
    if [[ "$slug" =~ $SLUG_REGEX ]]; then
      SLUGS+=("$slug")
    else
      echo "Skipping invalid slug directory name: '${slug}'"
    fi
  done < <(printf '%s\n' "${RAW_SLUGS[@]}" | sort -u)
fi

echo "Target slugs (${#SLUGS[@]}): ${SLUGS[*]:-<none>}"

SUMMARY_LINES=()

build_node_site() {
  local src_dir="$1"
  local dest_dir="$2"
  local base_path="$3"

  local build_dir
  build_dir="$(mktemp -d)"
  TEMP_DIRS+=("$build_dir")

  rsync -a --exclude='node_modules' --exclude='.git' "$src_dir/" "$build_dir/"

  local build_mode
  build_mode="$(node -e '
    const fs = require("fs");
    const pkg = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const script = (pkg.scripts && pkg.scripts.build || "").trim();
    if (!script) {
      console.log("none");
    } else if (/^vite\s+build$/.test(script)) {
      console.log("vite");
    } else if (/^astro\s+build$/.test(script)) {
      console.log("astro");
    } else {
      console.log("generic");
    }
  ' "$build_dir/package.json")"

  if [ "$build_mode" = "none" ]; then
    if [ -f "$build_dir/index.html" ]; then
      echo "  No build script in package.json; syncing as static site."
      mkdir -p "$dest_dir"
      rsync -a --delete --exclude='.git' --exclude='node_modules' --exclude='.DS_Store' "$build_dir/" "$dest_dir/"
      return 0
    fi
    echo "  Error: package.json has no build script and no index.html." >&2
    return 1
  fi

  (
    cd "$build_dir"
    export BASE_PATH="$base_path"
    export PUBLIC_URL="$base_path"
    export VITE_BASE="$base_path"
    export ASTRO_BASE="$base_path"
    export CI="true"

    if [ -f package-lock.json ]; then
      npm ci --no-audit --no-fund
    else
      npm install --no-audit --no-fund
    fi

    case "$build_mode" in
      vite)
        npm run build -- --base="$base_path"
        ;;
      astro)
        npm run build -- --base="$base_path"
        ;;
      generic)
        npm run build
        ;;
    esac
  )

  local out_dir=""
  for candidate in dist build out public; do
    if [ -d "$build_dir/$candidate" ]; then
      out_dir="$build_dir/$candidate"
      break
    fi
  done

  if [ -z "$out_dir" ]; then
    echo "  Error: Node build succeeded but no output directory (dist/build/out/public) was found." >&2
    return 1
  fi

  mkdir -p "$dest_dir"
  rsync -a --delete "$out_dir/" "$dest_dir/"
}

build_jekyll_site() {
  local src_dir="$1"
  local dest_dir="$2"
  local baseurl="$3"

  local out_dir
  out_dir="$(mktemp -d)"
  TEMP_DIRS+=("$out_dir")

  (
    cd "$src_dir"
    if [ -f Gemfile ]; then
      bundle install --quiet
      bundle exec jekyll build --baseurl "$baseurl" --destination "$out_dir"
    else
      jekyll build --baseurl "$baseurl" --destination "$out_dir"
    fi
  )

  mkdir -p "$dest_dir"
  rsync -a --delete "$out_dir/" "$dest_dir/"
}

if [ "${#SLUGS[@]}" -gt 0 ]; then
  for slug in "${SLUGS[@]}"; do
    src_dir="$REPO_ROOT/sites/$slug"
    dest_dir="$PAGES_DIR/$slug"
    base_path="${SITE_PREFIX}/${slug}/"
    baseurl_no_trailing="${SITE_PREFIX}/${slug}"
    live_url="${PUBLIC_ORIGIN}/${slug}/"

    if [ ! -d "$src_dir" ] || [ -z "$(find "$src_dir" -mindepth 1 -maxdepth 1 -print -quit)" ]; then
      if [ -d "$dest_dir" ]; then
        echo "Deleting removed slug: ${slug}"
        rm -rf "$dest_dir"
        SUMMARY_LINES+=("- **Deleted** \`${slug}\`")
      else
        echo "Slug '${slug}' already absent on gh-pages."
      fi
      continue
    fi

    if [ -f "$src_dir/package.json" ]; then
      echo "Building Node/JS slug '${slug}' (BASE_PATH=${base_path})..."
      build_node_site "$src_dir" "$dest_dir" "$base_path"
      SUMMARY_LINES+=("- **Built (Node/JS)** [\`${slug}\`](${live_url})")
    elif [ -f "$src_dir/_config.yml" ]; then
      echo "Building Jekyll slug '${slug}' (baseurl=${baseurl_no_trailing})..."
      build_jekyll_site "$src_dir" "$dest_dir" "$baseurl_no_trailing"
      SUMMARY_LINES+=("- **Built (Jekyll)** [\`${slug}\`](${live_url})")
    else
      echo "Syncing static slug '${slug}'..."
      mkdir -p "$dest_dir"
      rsync -a --delete --exclude='.git' --exclude='node_modules' --exclude='.DS_Store' "$src_dir/" "$dest_dir/"
      SUMMARY_LINES+=("- **Synced (Static)** [\`${slug}\`](${live_url})")
    fi
  done
fi

# Ensure root metadata on gh-pages
touch "$PAGES_DIR/.nojekyll"

if [ -f "$REPO_ROOT/CNAME" ] && [ -s "$REPO_ROOT/CNAME" ]; then
  cp "$REPO_ROOT/CNAME" "$PAGES_DIR/CNAME"
else
  rm -f "$PAGES_DIR/CNAME"
fi

if [ ! -f "$PAGES_DIR/index.html" ]; then
  cat > "$PAGES_DIR/index.html" <<'EOF'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>chudsite</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: system-ui, -apple-system, sans-serif;
        background: #0d1117;
        color: #e6edf3;
      }
      main {
        text-align: center;
        padding: 2rem;
      }
      code {
        background: #161b22;
        padding: 0.2rem 0.45rem;
        border-radius: 6px;
        border: 1px solid #30363d;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>chudsite</h1>
      <p>QuickSites are hosted at <code>/&lt;slug&gt;/</code>.</p>
    </main>
  </body>
</html>
EOF
fi

printf '%s\n' "$HEAD_SHA" > "$PAGES_DIR/.last-deployed-sha"

# Commit and push gh-pages
if [ "${GITHUB_ACTIONS:-false}" = "true" ]; then
  git -C "$PAGES_DIR" config user.name "github-actions[bot]"
  git -C "$PAGES_DIR" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
fi

git -C "$PAGES_DIR" add -A

if git -C "$PAGES_DIR" diff --cached --quiet; then
  echo "No changes to publish on gh-pages."
else
  commit_list="${SLUGS[*]:-metadata}"
  git -C "$PAGES_DIR" commit -m "Deploy QuickSites (${HEAD_SHA:0:7}): ${commit_list}"

  if [ "$DRY_RUN" = "true" ]; then
    echo "DRY_RUN=true: committed locally to gh-pages branch; skipping push."
  else
    git -C "$PAGES_DIR" push origin gh-pages
    echo "Pushed updated gh-pages branch."
  fi
fi

if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
  {
    echo "### QuickSite Deployment Summary"
    echo ""
    echo "- **Commit:** \`${HEAD_SHA:0:7}\`"
    echo "- **Mode:** $([ "$FULL_REBUILD" = "true" ] && echo "Full rebuild" || echo "Incremental")"
    echo "- **Base Origin:** ${PUBLIC_ORIGIN}"
    echo ""
    if [ "${#SUMMARY_LINES[@]}" -gt 0 ]; then
      printf '%s\n' "${SUMMARY_LINES[@]}"
    else
      echo "_No QuickSite slugs changed in this commit._"
    fi
  } >> "$GITHUB_STEP_SUMMARY"
fi
