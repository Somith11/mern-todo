import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The proxy forwards /api requests to the Express server during development,
// so the frontend can call "/api/..." without worrying about CORS or ports.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
