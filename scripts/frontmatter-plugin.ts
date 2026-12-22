import fm from "front-matter";
import type { Plugin } from "vite";

/**
 * Vite plugin: imports a .md file as { attributes, body }, parsed at build
 * time so the YAML parser never ships to the browser.
 */
export default function frontmatter(): Plugin {
  return {
    name: "frontmatter",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith(".md")) return null;
      const { attributes, body } = fm(code);
      return { code: `export default ${JSON.stringify({ attributes, body })};`, map: null };
    },
  };
}
