/* eslint-disable node/no-unsupported-features/node-builtins */

import { readFileSync } from "node:fs";

import Ajv2020 from "ajv/dist/2020.js";

const schema = JSON.parse(readFileSync(new URL("../schema/constants.v1.schema.json", import.meta.url), "utf8"));
const data = JSON.parse(readFileSync(new URL("../data/constants.v1.json", import.meta.url), "utf8"));

const ajv = new Ajv2020({
  allErrors: true,
  strict: true,
});

const validate = ajv.compile(schema);

if (!validate(data)) {
  console.error("Canonical schema validation failed:");
  for (const error of validate.errors ?? []) {
    console.error(`- ${error.instancePath || "/"} ${error.message ?? "is invalid"}`);
  }
  throw new Error("Canonical schema validation failed.");
}

const fail = (message) => {
  throw new Error(message);
};

const ensureUnique = (values, label) => {
  const seen = new Set();

  for (const value of values) {
    if (seen.has(value)) {
      fail(`Canonical validation failed: duplicate ${label} ${JSON.stringify(value)}`);
    }
    seen.add(value);
  }
};

ensureUnique(
  data.chains.map((chain) => chain.key),
  "chain key",
);
ensureUnique(
  data.chains.map((chain) => chain.chainId),
  "chainId",
);

const chainIds = new Set(data.chains.map((chain) => chain.chainId));

ensureUnique(
  data.networks.map((network) => network.chainId),
  "network chainId",
);

for (const network of data.networks) {
  if (!chainIds.has(network.chainId)) {
    fail(`Canonical validation failed: network references unknown chainId ${network.chainId}`);
  }
}

ensureUnique(
  data.tokens.map((token) => token.symbol),
  "token symbol",
);

const tokenSymbols = new Set(data.tokens.map((token) => token.symbol));

for (const token of data.tokens) {
  const addressChainIds = token.addresses.map((address) => address.chainId);
  ensureUnique(addressChainIds, `token ${token.symbol} address chainId`);

  for (const address of token.addresses) {
    if (!chainIds.has(address.chainId)) {
      fail(`Canonical validation failed: token ${token.symbol} references unknown chainId ${address.chainId}`);
    }
  }
}

ensureUnique(
  data.tokenEquivalences.map((equivalence) => equivalence.symbol),
  "token equivalence symbol",
);

for (const equivalence of data.tokenEquivalences) {
  if (!tokenSymbols.has(equivalence.targetSymbol)) {
    fail(
      `Canonical validation failed: token equivalence ${equivalence.symbol} targets unknown symbol ${equivalence.targetSymbol}`,
    );
  }
}

console.log("Canonical data validation passed.");
