import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

// the a11y subset CRA's react-app config warned on
const craA11y = [
  "alt-text",
  "anchor-has-content",
  "anchor-is-valid",
  "aria-activedescendant-has-tabindex",
  "aria-props",
  "aria-proptypes",
  "aria-role",
  "aria-unsupported-elements",
  "heading-has-content",
  "iframe-has-title",
  "img-redundant-alt",
  "no-access-key",
  "no-distracting-elements",
  "no-redundant-roles",
  "role-has-required-aria-props",
  "role-supports-aria-props",
  "scope",
];

export default [
  { ignores: ["build"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, "react-hooks": reactHooks, "jsx-a11y": jsxA11y },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...Object.fromEntries(craA11y.map((r) => [`jsx-a11y/${r}`, "warn"])),
      "react/jsx-uses-react": "error",
      "react/jsx-uses-vars": "error",
      // match CRA: unused callback args are fine
      "no-unused-vars": ["error", { args: "none", ignoreRestSiblings: true }],
    },
  },
];
