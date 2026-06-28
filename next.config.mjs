/**
 * GitHub Pages site served at the custom domain https://brettcarpenter.info/
 * - `output: 'export'` produces a fully static site in ./out
 * - Served at the domain root, so NO basePath/assetPrefix is needed.
 * - `images.unoptimized` is required because the default Image Optimization
 *   needs a server, which Pages does not provide.
 *
 * The custom domain is pinned by ./public/CNAME (copied into ./out on build).
 * If you ever drop the custom domain and serve from bcarpen6.github.io/brettcarpenter
 * instead, re-add `basePath: '/brettcarpenter'` and `assetPrefix: '/brettcarpenter/'`,
 * and delete public/CNAME.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
