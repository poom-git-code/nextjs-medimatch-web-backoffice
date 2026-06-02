import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: false,
	// output: "export",
	// distDir: "build",
	output: "standalone",
	trailingSlash: true,
	images: {
		unoptimized: true,
	},
};

export default nextConfig;
