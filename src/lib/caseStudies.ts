import { computeReadTime, slugFromPath, type MarkdownFile } from "@/lib/markdown";

// Case studies are markdown files in src/content/work, served at /work/<slug>.
// Same pipeline as the blog (see posts.ts), with work-specific frontmatter.

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  /** Position in lists; lower comes first. */
  order: number;
  stack: string[];
  metrics: CaseStudyMetric[];
  links: CaseStudyLink[];
  readTime: string;
  body: string;
}

interface FrontmatterAttributes {
  title?: string;
  summary?: string;
  role?: string;
  period?: string;
  order?: number;
  stack?: string[];
  metrics?: { value?: string | number; label?: string }[];
  links?: { label?: string; href?: string }[];
}

const modules = import.meta.glob<MarkdownFile<FrontmatterAttributes>>("../content/work/*.md", {
  import: "default",
  eager: true,
});

const caseStudies: CaseStudy[] = Object.entries(modules)
  .filter(([path]) => slugFromPath(path).toLowerCase() !== "readme")
  .map(([path, { attributes, body }]) => {
    const slug = slugFromPath(path);
    return {
      slug,
      title: attributes.title ?? slug,
      summary: attributes.summary ?? "",
      role: attributes.role ?? "",
      period: attributes.period ?? "",
      order: attributes.order ?? 99,
      stack: attributes.stack ?? [],
      // YAML turns a bare 0 into a number, so coerce every value to text.
      metrics: (attributes.metrics ?? []).map((m) => ({
        value: String(m.value ?? ""),
        label: m.label ?? "",
      })),
      links: (attributes.links ?? []).map((l) => ({
        label: l.label ?? "",
        href: l.href ?? "",
      })),
      readTime: computeReadTime(body),
      body,
    };
  })
  .sort((a, b) => a.order - b.order);

export const caseStudyPath = (slug: string) => `/work/${slug}`;

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
