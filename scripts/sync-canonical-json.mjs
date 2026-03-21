/* eslint-disable node/no-unsupported-features/node-builtins */

import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync(new URL("../src/generated", import.meta.url), { recursive: true });
copyFileSync(
  new URL("../data/constants.v1.json", import.meta.url),
  new URL("../src/generated/constants.v1.json", import.meta.url),
);

console.log("Copied data/constants.v1.json to src/generated/constants.v1.json");
