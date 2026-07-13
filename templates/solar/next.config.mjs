import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // This app lives inside a monorepo; pin tracing to its own dir.
  outputFileTracingRoot: here,
  images: {
    unoptimized: true,
    // Placeholder art is local SVG/JPG in /public/images. Allow SVG rendering.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
