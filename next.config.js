/** @type {import('next').NextConfig} */
module.exports = {
  images: { remotePatterns: [{ protocol: 'https', hostname: 'flagcdn.com' }, { protocol: 'https', hostname: '**' }] },
};
