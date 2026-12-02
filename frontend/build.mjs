import {build} from "esbuild";
await build({
  entryPoints: ["src/portal/App.jsx"],
  outfile: "../delivery/assets/portal.js", bundle:true, minify:true,
  jsx:"automatic", jsxImportSource:"ranch-cms",
  alias:{"ranch-cms/jsx-runtime":"./src/cms/runtime.js"},
  define:{"process.env.NODE_ENV":'"production"'},
  legalComments:"external", logLevel:"info",
});
