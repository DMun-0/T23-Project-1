import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite sin config, uten test-felt
export default defineConfig({
  plugins: [react()],
});
