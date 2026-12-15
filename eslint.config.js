import js from "@eslint/js";
import r3f from "@react-three/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "playwright-report", "test-results", "blob-report"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      reactHooks.configs.flat["recommended-latest"],
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    // The plugin's own `recommended` config uses the legacy eslintrc format,
    // so its rules are registered here by hand for the flat config.
    files: ["src/**/*.tsx"],
    plugins: { "@react-three": r3f },
    rules: r3f.configs.recommended.rules,
  },
]);
