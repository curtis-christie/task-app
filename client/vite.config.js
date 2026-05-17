import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/*
  ================================
  Vite Configuration
  ================================

  React handles JSX transformation.
  Tailwind compiles Tailwind v4 utilities.
  Vitest uses jsdom so React components can render in tests.
*/

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setupTests.js"],
    globals: true,
  },
});
