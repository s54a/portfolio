import { reactRouter } from "@react-router/dev/vite";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import { writer } from "./vite/writer-plugin";

export default defineConfig({
  server: { port: 3000 },
  plugins: [tailwindcss(), reactRouter(), babel({ presets: [reactCompilerPreset()] }), writer()],
  resolve: { tsconfigPaths: true },
  fmt: {
    sortTailwindcss: { stylesheet: "./src/index.css", functions: ["cn", "clsx", "cva"] },
    ignorePatterns: ["content/**"],
  },
  lint: {
    plugins: ["react", "typescript", "oxc"],
    rules: { "react/rules-of-hooks": "error" },
  },
});
