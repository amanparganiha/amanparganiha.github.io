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

/** front-matter parses bare YAML dates into Date objects; keep them as YYYY-MM-DD. */
export function normalizeDate(date: string | Date | undefined): string {
  if (date instanceof Date) return date.toISOString().slice(0, 10);
  return String(date ?? "");
}
