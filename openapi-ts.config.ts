import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "packages/openapi/openapi.yaml",
  output: "packages/api-client/src/client",
  plugins: ["@hey-api/typescript", "@hey-api/sdk", "@hey-api/client-fetch"]
});

