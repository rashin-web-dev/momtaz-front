/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "momtaz-front.latifyrashin.workers.dev/",
        pathname: "/**",
      },
    ],
  },

  transpilePackages: ["styled-components"],
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
