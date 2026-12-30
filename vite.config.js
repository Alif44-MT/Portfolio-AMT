import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Local dev e "/" , build (GitHub Pages) e "/Portfolio/"
  base: command === "build" ? "/Portfolio-AMT/" : "/",
}));
