import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import frontmatter from "./scripts/frontmatter-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  server: { host: "::", port: 8080 },
  plugins: [frontmatter(), react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
