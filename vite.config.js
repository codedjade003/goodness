import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,          // auto-open browser
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true,  // 👈 fixes “not updating” issues
      interval: 100,
    },
  },
});
