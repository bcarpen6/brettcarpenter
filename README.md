# brettcarpenter

Personal site built with [Next.js](https://nextjs.org) (static export) and deployed to **GitHub Pages**.

Live: https://bcarpen6.github.io/brettcarpenter/

## Local development

```bash
npm install
npm run dev      # http://localhost:3000/brettcarpenter
```

> Note: because `basePath` is set to `/brettcarpenter`, the dev server serves the
> app under that path, not at `/`.

## Build

```bash
npm run build    # outputs a static site to ./out
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export and publishes `./out` to GitHub Pages. No manual steps required.

**One-time setup:** in the repo, go to **Settings → Pages → Build and deployment**
and set **Source** to **GitHub Actions**.

## Renaming / custom domain

The repo name is encoded as `basePath` in [`next.config.mjs`](next.config.mjs).
If you rename the repo, update the `REPO` constant there. If you add a custom
domain, you can remove `basePath`/`assetPrefix` entirely.
