/**
 * GitHub Pages project site served at https://bcarpen6.github.io/brettcarpenter/
 * - `output: 'export'` produces a fully static site in ./out
 * - `basePath` / `assetPrefix` scope all routes and assets under the repo name
 * - `images.unoptimized` is required because the default Image Optimization
 *   needs a server, which Pages does not provide.
 *
 * If you rename the repo, update REPO below (or set a custom domain and drop basePath).
 */
const REPO = 'brettcarpenter';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: `/${REPO}`,
  assetPrefix: `/${REPO}/`,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
