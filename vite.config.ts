import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    // Sends every /api call from the page to the Fastify server.
    proxy: {
      "/api": "http://127.0.0.1:4000",
    },
  },
});
