/** @type {import('next').NextConfig} */
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const isPages = process.env.DEPLOY_TARGET === 'gh-pages';
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  assetPrefix: isPages && repoName ? `/${repoName}` : '',
};
export default nextConfig;
