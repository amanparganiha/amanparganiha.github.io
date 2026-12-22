import { computeReadTime, slugFromPath, type MarkdownFile } from "@/lib/markdown";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  readTime: string;
}

export interface Post extends PostMeta {
  body: string;
}

interface FrontmatterAttributes {
  title?: string;
  date?: string;
  tags?: string[];
  excerpt?: string;
}

// Every markdown file in src/content/posts, parsed at build time by
// scripts/frontmatter-plugin.ts.
const modules = import.meta.glob<MarkdownFile<FrontmatterAttributes>>("../content/posts/*.md", {
  import: "default",
  eager: true,
});

const posts: Post[] = Object.entries(modules)
  // README.md lives in the folder for documentation: skip anything without frontmatter.
  .filter(([path]) => slugFromPath(path).toLowerCase() !== "readme")
  .map(([path, { attributes, body }]) => {
    const slug = slugFromPath(path);
    return {
      slug,
      title: attributes.title ?? slug,
      date: (attributes.date ?? "").slice(0, 10), // YAML dates arrive as ISO timestamps
      tags: attributes.tags ?? [],
      excerpt: attributes.excerpt ?? "",
      readTime: computeReadTime(body),
      body,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return Array.from(set).sort();
}

export function formatDate(date: string, opts?: Intl.DateTimeFormatOptions): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  // Dates are plain UTC days. Without timeZone, readers west of Greenwich would
  // see the day before, and hydration would disagree with the prerendered page.
  return parsed.toLocaleDateString("en-US", {
    ...(opts ?? { year: "numeric", month: "short", day: "numeric" }),
    timeZone: "UTC",
  });
}
