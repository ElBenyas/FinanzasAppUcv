import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// SPA con Vite + TanStack Router (sin SSR). Salida de build: dist/
export default defineConfig({
  plugins: [
    // Debe ir antes del plugin de React
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    // Alias "@/*" definido en tsconfig.json (soporte nativo de Vite)
    tsconfigPaths: true,
  },
});
