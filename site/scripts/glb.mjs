// npm run glb [-- DATA_DIR]: compress every boards/<B>/model.glb of the site data in place (docs/SITE.md section 8):
// KiCad / OCCT writes one primitive per face group (Nano_PCB5070_REV_8: 42,684 accessors); join + weld + quantize +
// meshopt makes it small and quick to draw. The part nodes (named by reference) and their transforms are kept.
// Default DATA_DIR: public/data if it exists (CI), else ../work/site/data (local). Already compressed files are skipped.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS, EXTMeshoptCompression } from "@gltf-transform/extensions";
import { dedup, join, prune, quantize, reorder, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, "..");
const arg = process.argv[2];
const dataDir = arg ? path.resolve(arg)
  : fs.existsSync(path.join(site, "public", "data")) ? path.join(site, "public", "data")
  : path.resolve(site, "..", "work", "site", "data");

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder,
});

const boards = path.join(dataDir, "boards");
let before = 0, after = 0;
for (const b of fs.readdirSync(boards).sort()) {
  const f = path.join(boards, b, "model.glb");
  if (!fs.existsSync(f)) continue;
  const doc = await io.read(f);
  if (doc.getRoot().listExtensionsUsed().some((e) => e.extensionName === "EXT_meshopt_compression")) {
    console.log(`${b}: already compressed (${(fs.statSync(f).size / 1e6).toFixed(2)} MB)`);
    continue;
  }
  const n0 = fs.statSync(f).size;
  await doc.transform(dedup(), join({ keepMeshes: true, keepNamed: true }), weld(), prune(), quantize(), reorder({ encoder: MeshoptEncoder }));
  doc.createExtension(EXTMeshoptCompression).setRequired(true)
    .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  const out = await io.writeBinary(doc);
  fs.writeFileSync(f, out);
  // board.json records the size the app shows ("Load the 3D model (x MB)")
  const bj = path.join(boards, b, "board.json");
  if (fs.existsSync(bj)) {
    const meta = JSON.parse(fs.readFileSync(bj, "utf8"));
    if (meta.model3d) {
      meta.model3d.bytes = out.byteLength;
      fs.writeFileSync(bj, JSON.stringify(meta, null, 1) + "\n");
    }
  }
  before += n0; after += out.byteLength;
  console.log(`${b}: ${(n0 / 1e6).toFixed(2)} -> ${(out.byteLength / 1e6).toFixed(2)} MB`);
}
if (before) console.log(`total ${(before / 1e6).toFixed(1)} -> ${(after / 1e6).toFixed(1)} MB`);
