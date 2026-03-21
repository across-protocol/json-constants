import canonicalConstantsV1 from "./generated/constants.v1.json";

import type {
  AcrossCanonicalConstantsSchema as CanonicalConstantsV1,
  Chain as CanonicalChain,
  ChainFamily as CanonicalChainFamily,
  ChainGroup as CanonicalChainGroup,
  Network as CanonicalNetwork,
  NetworkGroup as CanonicalNetworkGroup,
  Token as CanonicalToken,
  TokenAddress as CanonicalTokenAddress,
  TokenEquivalence as CanonicalTokenEquivalence,
} from "./generated/canonical-types";

export type {
  CanonicalChain,
  CanonicalChainFamily,
  CanonicalChainGroup,
  CanonicalConstantsV1,
  CanonicalNetwork,
  CanonicalNetworkGroup,
  CanonicalToken,
  CanonicalTokenAddress,
  CanonicalTokenEquivalence,
};

export const CANONICAL_CONSTANTS_V1 = canonicalConstantsV1 as CanonicalConstantsV1;
