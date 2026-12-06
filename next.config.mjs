/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Send the bare domain to www so Google indexes a single address.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "buzzardsecurity.com" }],
        destination: "https://www.buzzardsecurity.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
