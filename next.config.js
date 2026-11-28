/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  agentRules: false,
  trailingSlash: true,
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
