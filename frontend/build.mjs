import { build } from "esbuild";

await build({
  entryPoints: { app: "src/index.js", styles: "src/styles.css" },
  outdir: "../dist/static/react",
  bundle: true,
  minify: true,
  jsx: "automatic",
  loader: { ".js": "jsx" },
  external: ["/static/media/*"],
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "info",
});
