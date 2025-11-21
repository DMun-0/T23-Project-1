import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",          // Viktig for React testing
    globals: true,                  // Gjør at du kan bruke `describe`, `it` uten import
    setupFiles: "./src/setupTests.ts", // Hvis du har global setup (f.eks. React Testing Library)
  },
});
