import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Only used when VITE_API_BASE=/api (previewing on a port other than 3000).
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
        headers: { Origin: "http://localhost:3000" },
      },
    },
  },
});
