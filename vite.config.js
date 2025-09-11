/*import { defineConfig } from "vite";

export default defineConfig({
  root: ".", // project root
  publicDir: "public", // where your images live
  build: {
    outDir: "dist", // build output
    rollupOptions: {
      input: {}, // no HTML entry here (njk build handles that)
    },
  },
  server: {
    open: true, // auto open in browser
  },
});
*/
// vite.config.js
import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  publicDir: "public", // copies images to dist/
  build: {
    outDir: "dist",
    rollupOptions: {
      // only CSS entry since you have no JS
      input: "css/style.css",
    },
  },
  server: {
    open: true, // auto-open browser
  },
});
