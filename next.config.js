/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.momtaz-academy.ir",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: ["styled-components"],
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig