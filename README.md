# brettcarpenter

Personal site built with [Next.js](https://nextjs.org) (static export) and deployed to **GitHub Pages**.

Live: https://www.brettcarpenter.info/

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # outputs a static site to ./out
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export and publishes `./out` to GitHub Pages. No manual steps required.

Pages is configured to deploy from **GitHub Actions** (Settings → Pages → Source),
and the custom domain `www.brettcarpenter.info` is pinned by [`public/CNAME`](public/CNAME),
which is copied into the build output so the domain survives every deploy.

## Custom domain

The site is served at `www.brettcarpenter.info` (the apex `brettcarpenter.info`
redirects to it via GitHub), so there is **no** `basePath`. If you ever drop the custom domain and want to serve from
`bcarpen6.github.io/brettcarpenter` instead, re-add `basePath`/`assetPrefix` in
[`next.config.mjs`](next.config.mjs) and delete `public/CNAME`.
