import { createRequire } from "node:module";
import { isDeepStrictEqual } from "node:util";

const require = createRequire(import.meta.url);

const local = require("../dist/cjs/index.js");
const upstream = require("upstream-legacy-constants");

const localKeys = Object.keys(local).sort();
const upstreamKeys = Object.keys(upstream).sort();

if (!isDeepStrictEqual(localKeys, upstreamKeys)) {
  console.error("Legacy equivalence failed: export keys differ.");
  console.error("Local exports:", localKeys);
  console.error("Upstream exports:", upstreamKeys);
  throw new Error("Legacy equivalence failed: export keys differ.");
}

const mismatches = [];

for (const key of localKeys) {
  if (!isDeepStrictEqual(local[key], upstream[key])) {
    mismatches.push(key);
  }
}

if (mismatches.length > 0) {
  console.error("Legacy equivalence failed for exports:", mismatches.join(", "));
  throw new Error(`Legacy equivalence failed for exports: ${mismatches.join(", ")}`);
}

console.log("Legacy equivalence passed against upstream-legacy-constants.");
