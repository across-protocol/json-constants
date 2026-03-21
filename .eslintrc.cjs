module.exports = {
  env: {
    browser: false,
    es2021: true,
    mocha: true,
    node: true,
  },
  plugins: ["@typescript-eslint"],
  extends: ["standard", "plugin:prettier/recommended", "plugin:node/recommended"],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 12,
  },
  overrides: [
    {
      files: ["scripts/**/*.mjs"],
      rules: {
        "node/no-unsupported-features/es-builtins": ["error", { version: ">=16.0.0" }],
        "node/no-unsupported-features/node-builtins": ["error", { version: ">=16.0.0" }],
      },
    },
  ],
  rules: {
    "node/no-unsupported-features/es-syntax": ["error", { ignores: ["modules"] }],
    "@typescript-eslint/no-var-requires": 0,
  },
};
