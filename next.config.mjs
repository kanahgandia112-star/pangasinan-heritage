/** @type {import('next').NextConfig} */
const nextConfig = {
  // JAMstack-style deployment: emits a fully static /out folder
  // (Requirement: "Deployable ... static or JAMstack-style deployment")
  output: "export",
  images: {
    // Static export can't use the Next.js image optimizer server,
    // so images are pre-sized instead (see components/atoms/Image.tsx).
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
