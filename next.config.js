/** @type {import('next').NextConfig } */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "momtaz.onrender.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.momtaz-academy.ir",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "momtaz-front.latifyrashin.workers.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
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
