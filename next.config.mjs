/** @type {import('next').NextConfig} */
const nextConfig = {
  // Addresses without a language are from the previous site. Hebrew browsers go to /he.
  async redirects() {
    const hebrew = [{ type: 'header', key: 'accept-language', value: '(he|iw).*' }];
    const paths = ['', '/suppliers', '/products', '/about-us', '/contact', '/accessibility', '/privacy'];
    return paths.flatMap((path) => [
      { source: path || '/', has: hebrew, destination: `/he${path}`, permanent: false },
      { source: path || '/', destination: `/en${path}`, permanent: false },
    ]);
  },
};

export default nextConfig;
