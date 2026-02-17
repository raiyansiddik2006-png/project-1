import { build } from "esbuild";
import { nodeExternalsPlugin } from "esbuild-node-externals";
const isProd = process.env.NODE_ENV === "production";
build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "node",
  target: ["node20"],
  outdir: "dist",
  format: "esm",
  alias: {
    "@": "./src",
  },
  minify: isProd,
  sourcemap: !isProd,
  plugins: [nodeExternalsPlugin()],
  logLevel: "info",
}).catch(() => process.exit(1));
