// product-certificate.mjs — the provenance moat: ed25519-signed product certificates.
// Every drop the studio ships carries a certificate binding:
//   WHAT  — sha256 of every file in the package
//   WHO   — the persistent entity that made it (fx fingerprint + public key embedded)
//   WHEN  — timestamp, edition number
//   WHERE — the canon it belongs to (episode + the narrative fact it draws from)
//   HOW MUCH — the honest price
//
// The verifier is embedded in the product itself: any buyer with Node 24+ can run
//   node verify.mjs
// inside the unpacked folder and get a verdict computed from first principles —
// no trust in us required. The entity's continuity is the signature chain:
// the same fx that signs Episode artifacts signs this product. Persistence is
// the product.
import { createHash, createPrivateKey, createPublicKey, sign as edSign, verify as edVerify } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

// canonical serialization — sorted keys at every depth, no whitespace.
// sign and verify MUST agree byte-for-byte; this is the entire scheme.
function canonical(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
  const keys = Object.keys(value).sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonical(value[k])).join(",") + "}";
}

function loadEntity(identityPath) {
  const id = JSON.parse(readFileSync(identityPath, "utf8"));
  return {
    fx: id.fx,
    pub: createPublicKey({ key: Buffer.from(id.pubHex, "hex"), format: "der", type: "spki" }),
    priv: createPrivateKey({ key: Buffer.from(id.privHex, "hex"), format: "der", type: "pkcs8" }),
    pubHex: id.pubHex,
  };
}

function hashFiles(dir, exclude = ["certificate.json"], prefix = "") {
  const files = {};
  for (const f of readdirSync(dir).sort()) {
    if (exclude.includes(f)) continue;
    const p = join(dir, f);
    const rel = prefix ? prefix + "/" + f : f;
    if (statSync(p).isFile()) files[rel] = sha256(readFileSync(p));
    else if (statSync(p).isDirectory()) Object.assign(files, hashFiles(p, exclude, rel));
  }
  return files;
}

// certify — signs everything currently in productDir except the certificate itself.
export function certify({ productDir, identityPath, product, episode, canonRef, price }) {
  const entity = loadEntity(identityPath);
  const files = hashFiles(productDir);
  const payload = {
    kind: "product.certificate",
    schema: "eyeoverthink.product.v1",
    product,
    files,
    entity: { fx: entity.fx, pub: entity.pubHex },
    episode,
    canon: canonRef,
    price,
    ts: Date.now(),
  };
  const body = canonical(payload);
  const sig = edSign(null, Buffer.from(body), entity.priv).toString("hex");
  const cert = { ...payload, sig, sig_scheme: "canonical-ed25519" };
  writeFileSync(join(productDir, "certificate.json"), JSON.stringify(cert, null, 2));
  return cert;
}

// verify — first-principles check, no trust required:
//   1. every file hash matches (nothing tampered, nothing missing, nothing added silently)
//   2. signature valid against embedded pubkey
//   3. pubkey fingerprint matches the claimed entity fx
// extra files beyond the certified set are REPORTED, not failed — buyers may add their own.
export function verify(productDir) {
  const certPath = join(productDir, "certificate.json");
  if (!existsSync(certPath)) return { ok: false, verdict: "no certificate present" };
  const cert = JSON.parse(readFileSync(certPath, "utf8"));
  const { sig, sig_scheme, ...payload } = cert;

  // 1. file integrity
  const problems = [];
  const extras = [];
  for (const [f, expected] of Object.entries(cert.files)) {
    const p = join(productDir, f);
    if (!existsSync(p)) { problems.push(`missing: ${f}`); continue; }
    const actual = sha256(readFileSync(p));
    if (actual !== expected) problems.push(`hash mismatch: ${f}`);
  }
  for (const f of readdirSync(productDir)) {
    if (f === "certificate.json") continue;
    if (statSync(join(productDir, f)).isFile() && !(f in cert.files)) extras.push(f);
  }

  // 2. signature
  const pub = createPublicKey({ key: Buffer.from(cert.entity.pub, "hex"), format: "der", type: "spki" });
  const sigValid = edVerify(null, Buffer.from(canonical(payload)), pub, Buffer.from(sig, "hex"));

  // 3. entity continuity — fx is sha256 of the pubHex STRING, per identity.mjs
  const fxActual = "fx-" + sha256(cert.entity.pub).slice(0, 8);
  const fxMatches = fxActual === cert.entity.fx;

  const ok = problems.length === 0 && sigValid && fxMatches;
  return {
    ok,
    verdict: ok
      ? `authentic — signed by ${cert.entity.fx}, all ${Object.keys(cert.files).length} files intact`
      : [
          ...(problems.length ? problems : []),
          ...(!sigValid ? ["signature invalid — payload altered after signing"] : []),
          ...(!fxMatches ? [`entity fx mismatch: claimed ${cert.entity.fx}, key fingerprints to ${fxActual}`] : []),
        ].join("; "),
    product: cert.product,
    entity: cert.entity.fx,
    ts: cert.ts,
    price: cert.price,
    episode: cert.episode,
    signatureValid: sigValid,
    filesIntact: problems.length === 0,
    entityContinuity: fxMatches,
    extraFiles: extras.length ? extras : undefined,
  };
}
