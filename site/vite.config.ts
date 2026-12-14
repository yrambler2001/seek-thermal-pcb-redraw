// The site's Vite config (docs/SITE.md). The data folder of tools/site_data.py is served under <base>data/:
//  - in CI the data is put into public/data/ (pages.yml) and Vite copies it like any public file;
//  - locally (no public/data/) it is read from SITE_DATA or ../work/site/data: served by the dev / preview server and
//    copied into dist/data/ after a build. Files whose name starts with "_" (site_data.py's own stats) are left out.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const here = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.SITE_BASE ?? "/seek-thermal-pcb-redraw/";
const publicData = path.join(here, "public", "data");
const dataDir = process.env.SITE_DATA
  ? path.resolve(process.env.SITE_DATA)
  : fs.existsSync(publicData)
    ? null
    : path.resolve(here, "..", "work", "site", "data");

const MIME: Record<string, string> = {
  ".json": "application/json", ".svg": "image/svg+xml", ".avif": "image/avif", ".webp": "image/webp", ".glb": "model/gltf-binary",
  ".pdf": "application/pdf", ".html": "text/html; charset=utf-8", ".png": "image/png",
};

// third-party-licences.md (Vite's build.license) lacks two texts the bundles need (site review 3, S6): the
// @loaders.gl / @math.gl packages ship no licence file (their vis.gl repositories carry the same MIT text as
// @probe.gl's, which does ship it), and three's GLTF example bundles meshoptimizer's decoder (MIT) under three's name.
function licenceExtra(): Plugin {
  let outDir = "";
  return {
    name: "licence-extra", apply: "build", enforce: "post",
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    closeBundle() {
      const f = path.join(outDir, "third-party-licences.md");
      if (!fs.existsSync(f)) return;
      const read = (p: string) => fs.readFileSync(path.join(here, "node_modules", p), "utf-8").trim();
      const vis = read("@probe.gl/env/LICENSE");
      const mo = read("meshoptimizer/LICENSE.md");
      fs.appendFileSync(f, [
        "", "## Licence texts not shipped by the packages", "",
        "### @loaders.gl/core, images, loader-utils, worker-utils; @math.gl/core, polygon, types, web-mercator (MIT)", "",
        "These vis.gl packages ship no licence file; their repositories carry the vis.gl MIT licence:", "",
        "```", vis, "```", "",
        "### meshoptimizer's decoder (MIT), bundled with three.js's GLTF loader (three/examples/jsm/libs/meshopt_decoder.module.js)", "",
        "```", mo.replace(/\s*\([^)]*@[^)]*\)/g, ""), "```", "",
      ].join("\n"));
    },
  };
}

function skip(name: string) {
  return name.startsWith("_");
}

function siteData(base: () => string): Plugin {
  const serve = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const prefix = base() + "data/";
    if (!dataDir || !req.url || !req.url.startsWith(prefix)) return next();
    // decodeURI as Vite's preview server (sirv) does in CI, where the data is a public/ folder: %2B stays %2B there,
    // so a data path with '+' would work here and fail there (the v1.0.0 Pages run); site_data.py --check forbids them
    const rel = decodeURI(req.url.slice(prefix.length).split("?")[0]);
    const f = path.resolve(dataDir, rel);
    if (!f.startsWith(dataDir + path.sep) || skip(path.basename(f)) || !fs.existsSync(f) || fs.statSync(f).isDirectory())
      return next();
    res.setHeader("Content-Type", MIME[path.extname(f).toLowerCase()] ?? "application/octet-stream");
    res.setHeader("Content-Length", String(fs.statSync(f).size));
    fs.createReadStream(f).pipe(res);
  };
  let outDir = "dist";
  return {
    name: "site-data",
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    configureServer(s) { s.middlewares.use(serve); },
    configurePreviewServer(s) { s.middlewares.use(serve); },
    closeBundle() {
      if (!dataDir || !fs.existsSync(dataDir)) return;
      fs.cpSync(dataDir, path.join(outDir, "data"), {
        recursive: true,
        filter: (src: string) => !skip(path.basename(src)) || src === dataDir,
      });
    },
  };
}

export default defineConfig(({ command, isPreview, mode }) => {
  const base = command === "build" || isPreview ? BASE : "/";
  // SITE_DEV_HOST=1 in site/.env.local (a machine's own file, never committed): the dev server listens on the local
  // network too (phones, other computers); without it, this machine only
  const lan = loadEnv(mode, here, "SITE_").SITE_DEV_HOST === "1";
  return {
    base,
    plugins: [licenceExtra(), react(), siteData(() => base)],
    // the bundled libraries' licence notices (MIT / ISC ... ask for them with every copy): dist/third-party-licences.md,
    // linked from About (site review 2, S8)
    build: { target: "es2022", chunkSizeWarningLimit: 900, license: { fileName: "third-party-licences.md" } },
    server: { port: 5178, strictPort: true, ...(lan ? { host: true } : {}) },
    preview: { port: 5179, strictPort: true },
  };
});
