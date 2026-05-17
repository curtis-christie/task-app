import { defineConfig } from "vitest/config";

/*
  ================================
  Vitest Configuration
  ================================

  The setup file loads test environment variables
  before app.js imports the database pool.
*/

export default defineConfig({
  test: {
    environment: "node",
    setupFiles: ["./src/test/setupEnv.js"],
  },
});
