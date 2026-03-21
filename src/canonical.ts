import constantsV1 from "./generated/constants.v1.js";

import type {
  Chain,
  ChainFamily,
  ChainGroup,
  ConstantsV1,
  Network,
  NetworkGroup,
  Token,
  TokenAddress,
  TokenEquivalence,
} from "./generated/canonical-types";

export type {
  Chain,
  ChainFamily,
  ChainGroup,
  ConstantsV1,
  Network,
  NetworkGroup,
  Token,
  TokenAddress,
  TokenEquivalence,
};

export const CONSTANTS_V1 = constantsV1 as ConstantsV1;
