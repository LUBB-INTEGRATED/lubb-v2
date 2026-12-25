import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  // public/ is served as-is: vendored browser scripts, not app source.
  globalIgnores(["**/public/**", "**/.next/**", "out/**"]),
  {
    extends: [...next],
  },
]);
