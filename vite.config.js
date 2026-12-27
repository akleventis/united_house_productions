import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// keep CRA's output dir and env names, netlify is set up for both
export default defineConfig({
  plugins: [react()],
  envPrefix: "REACT_APP_",
  build: { outDir: "build" },
});
