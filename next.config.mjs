/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/fees", destination: "/courses#fees", permanent: true },
    ];
  },
};

export default nextConfig;
