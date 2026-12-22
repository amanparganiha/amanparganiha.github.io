// Helpers shared by the markdown-backed content loaders (blog posts and case studies).

/** "src/content/posts/my-post.md" -> "my-post" */
export function slugFromPath(path: string): string {
  return path.split("/").pop()!.replace(/\.md$/, "");
}

export function computeReadTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min`;
}

/** What importing a .md file gives you (see scripts/frontmatter-plugin.ts). */
export interface MarkdownFile<Attributes> {
  attributes: Attributes;
  body: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export interface Heading {
  id: string;
  text: string;
}

/** The "## " headings of a post, for its table of contents. Skips code blocks. */
export function getHeadings(body: string): Heading[] {
  const prose = body.replace(/^```[\s\S]*?^```/gm, "");
  return Array.from(prose.matchAll(/^## (.+)$/gm), ([, raw]) => {
    const text = raw.replace(/[*_`]/g, "").trim();
    return { id: slugify(text), text };
  });
}
