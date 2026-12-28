import type { NextConfig } from "next";

// Next.js looks for the topmost lockfile to find the project. Agents work in
// checkouts inside this repo, so it would pick the outer one. Name it instead.
const projectRoot = process.cwd();

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Standalone output for Docker deployment
  output: "standalone",
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
};

export default nextConfig;
