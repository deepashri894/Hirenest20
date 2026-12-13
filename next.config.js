/** @type {import('next').NextConfig} */
module.exports = {
  transpilePackages: ['motion'],
  images: { remotePatterns: [{ protocol: 'https', hostname: 'flagcdn.com' }, { protocol: 'https', hostname: '**' }] },
};
