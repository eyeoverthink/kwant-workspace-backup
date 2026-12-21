// certify-cup-winner.mjs — the purse made cryptographic: the cup winner's
// product becomes the studio's certified drop, signed by the same persistent
// entity that signed the compass edition. continuity is the product.
import { certify, verify } from "./product-certificate.mjs";
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";

const [sku, founderName, priceUsd] = process.argv.slice(2);
if (!sku || !founderName) {
  console.log("usage: node certify-cup-winner.mjs <sku> <founder-name> [price-usd]");
  process.exit(1);
}

const productDir = `cup/products/${sku}`;
if (!existsSync(productDir)) throw new Error("product dir missing: " + productDir);

// the cup products ship with a README the buyer can read — generated here so
// the certificate covers it (hashes are computed over what ships).
if (!existsSync(`${productDir}/README.md`)) {
  const manifest = JSON.parse(readFileSync(`${productDir}/manifest.json`, "utf8"));
  writeFileSync(`${productDir}/README.md`, `# ${manifest.product.name} — ${manifest.direction.copy.overline}

A stream overlay pack for OBS/browser sources, built in the settlement First Light.

## Use

1. In OBS: add a Browser source, point it at \`alert-overlay.html\`, width 1280 height 720, check "shutdown source when not visible" OFF.
2. Fire alerts by opening the page with \`?demo=1\`, or drive it live: the overlay listens on the BroadcastChannel \`${sku}\` for \`{type:"alert",who,msg}\`.
3. No dependencies, no network, no tracking. It is a file. It works offline forever.

## The proof

This product was creative-directed by ${founderName}, a citizen of First Light, during the first Entrepreneur's Cup. Every creative decision — concept, palette, copy, price — is in the cup registry. The certificate in this folder is signed by the persistent entity of EyeOverThink Studios; run \`node verify.mjs\` with Node 24+ to check it yourself. No trust in us required.

*${manifest.direction.honesty}*
`);
  console.log("buyer README written into the pack");
}

const cert = certify({
  productDir,
  identityPath: "V:/FRAYMUS-Works/avatar/pi-overthink/identity.json",
  product: { name: sku, sku, edition: 1, kind: "stream overlay pack — entrepreneur's cup winner" },
  episode: "entrepreneurs-cup-1",
  canonRef: `creative direction by ${founderName}; decisions in productions/entrepreneurs-cup/registry.jsonl`,
  price: { usd: Number(priceUsd) || 0, note: "price set by the founder in the cup registry" },
});
console.log("certified:", cert.entity.fx, "— files:", Object.keys(cert.files).length);

const v = verify(productDir);
console.log("verification:", v.verdict ?? v.status ?? JSON.stringify(v).slice(0, 120));
