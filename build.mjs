import { build } from "esbuild";
import fs from "fs";
import path from "path";

const bunBundleShim = path.resolve("src/shims/bun-bundle.ts");

const bunBundlePlugin = {
  name: "bun-bundle-alias",
  setup(build) {
    // Redirige cualquier import exacto "bun:bundle" al shim local
    build.onResolve({ filter: /^bun:bundle$/ }, () => {
      return { path: bunBundleShim };
    });
  },
};

await build({
  entryPoints: ["src/entrypoints/cli.tsx"],
  outfile: "dist/cli.js",
  bundle: true,
  platform: "node",
  format: "cjs",
  sourcemap: true,
  sourcesContent: true,
  target: ["node18"],
  logLevel: "info",
  plugins: [bunBundlePlugin],
});

// shebang para CLI
const outFile = "dist/cli.js";
const out = fs.readFileSync(outFile, "utf8");
if (!out.startsWith("#!")) fs.writeFileSync(outFile, "#!/usr/bin/env node\n" + out);
fs.chmodSync(outFile, 0o755);
