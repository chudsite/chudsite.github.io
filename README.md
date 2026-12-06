# chudsite — QuickSite Monorepo

Incremental multi-site GitHub Pages host for `chudbot`.

## Layout

```text
sites/
  <slug>/           # One directory per QuickSite (slug regex: ^[a-z0-9][a-z0-9-]{1,40}$)
    index.html      # Static HTML/CSS/JS, OR package.json (Node/Vite/Astro/React), OR _config.yml (Jekyll)
.github/
  workflows/deploy.yml
  scripts/build-and-sync.sh
```

## How Incremental Deploys Work

1. On every push to `main`, `.github/workflows/deploy.yml` diffs changed paths under `sites/` against the last deployed SHA (`.last-deployed-sha` on `gh-pages`).
2. Only changed or deleted `<slug>` directories are rebuilt or removed on `gh-pages`; untouched sites remain intact.
3. Supported site types:
   - **Static HTML/CSS/JS:** Copied directly into `gh-pages/<slug>/`.
   - **Node/JS (`package.json`):** Built with `BASE_PATH` / `PUBLIC_URL` / `VITE_BASE` / `ASTRO_BASE` set automatically (`--base` is also passed for standard Vite/Astro build scripts). Output from `dist/`, `build/`, `out/`, or `public/` is synced to `gh-pages/<slug>/`.
   - **Jekyll (`_config.yml`):** Built with `jekyll build --baseurl <prefix>/<slug>`.
4. `BASE_PATH` is auto-detected:
   - If the repository is `<owner>.github.io` or has a root `CNAME` file → `/<slug>/`
   - Otherwise (Project Pages, e.g. `chudsite/chudsite`) → `/<repo>/<slug>/`

## GitHub Pages Setting

In **Settings → Pages**:
- **Source:** Deploy from a branch
- **Branch:** `gh-pages` / `(root)`
