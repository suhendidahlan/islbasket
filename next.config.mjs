/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nos.jkt-1.neo.id",
      },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["suheapparel.my.id", "localhost:3000"],
    },
  },
};

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'sha256-DueWcbxgRVJl6J5x2OBGlMjJ0RI9aTrwDoqaA4GHDhs=';
`;

export default nextConfig;
