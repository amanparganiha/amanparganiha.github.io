import { describe, it, expect } from "vitest";
import {
  achievements,
  certifications,
  contributions,
  education,
  experiences,
  featuredProjects,
  personalInfo,
  projectCategories,
  projects,
  skillCategories,
} from "@/data/portfolio";
import { figures } from "@/components/figures";
import { caseStudyPath, getAllCaseStudies } from "@/lib/caseStudies";
import { parseImage } from "@/lib/images";
import { getAllPosts } from "@/lib/posts";
import { projectsById } from "@/lib/projects";

describe("projects data", () => {
  it("uses unique ids (the command palette deep-links /projects?p=<id>)", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every project at least one label, without repeats", () => {
    for (const p of projects) {
      expect(p.categories.length).toBeGreaterThan(0);
      expect(new Set(p.categories).size).toBe(p.categories.length);
    }
  });

  it("has no empty filter on the Projects page", () => {
    for (const c of projectCategories) {
      expect(projects.some((p) => p.categories.includes(c))).toBe(true);
    }
  });

  it("finds every project listed for the home page", () => {
    expect(projectsById(featuredProjects).map((p) => p.id)).toEqual(featuredProjects);
  });

  // The home page and the Projects page both show these as cards.
  it("gives every card its text and picture", () => {
    const cards = projects.filter((p) => p.caseStudy || featuredProjects.includes(p.id));
    for (const p of cards) {
      expect(p.context, `${p.title} needs a context`).toBeTruthy();
      expect(p.outcome, `${p.title} needs an outcome`).toBeTruthy();
      expect(p.cover, `${p.title} needs a cover`).toBeTruthy();
    }
  });
});

describe("case studies", () => {
  const studies = getAllCaseStudies();
  const paths = new Set(studies.map((s) => caseStudyPath(s.slug)));

  it("resolves every link to a case study", () => {
    const links = [
      ...projects.map((p) => p.caseStudy),
      ...experiences.map((e) => e.caseStudy),
    ].filter((link): link is string => !!link);

    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(paths, `${link} has no file in src/content/work`).toContain(link);
    }
  });

  it("gives every case study a title, summary and metrics", () => {
    expect(studies.length).toBeGreaterThan(0);
    for (const s of studies) {
      expect(s.title, `${s.slug} needs a title`).not.toBe(s.slug);
      expect(s.summary, `${s.slug} needs a summary`).not.toBe("");
      expect(s.metrics.length, `${s.slug} needs metrics`).toBeGreaterThan(0);
      for (const m of s.metrics) {
        expect(m.value).not.toBe("");
        expect(m.label).not.toBe("");
      }
    }
  });
});

describe("pictures", () => {
  const files = new Set(
    Object.keys(import.meta.glob("/public/**/*.{webp,png,jpg,svg}")).map((path) => path.replace("/public", "")),
  );
  const inMarkdown = (body: string) => [...body.matchAll(/!\[([^\]]*)\]\((\S+?)[\s)]/g)].map(([, alt, src]) => ({ src, alt }));
  const pictures = [
    ...projects.map((p) => ({ src: p.cover, alt: p.coverAlt })),
    ...getAllCaseStudies().flatMap((s) => [{ src: s.cover, alt: s.coverAlt }, ...inMarkdown(s.body)]),
    ...getAllPosts().flatMap((p) => inMarkdown(p.body)),
  ].filter((p): p is { src: string; alt: string | undefined } => !!p.src);
  const drawn = pictures.filter((p) => p.src.startsWith("/figures/"));
  const shot = pictures.filter((p) => !p.src.startsWith("/figures/"));

  it("draws every figure it refers to", () => {
    expect(drawn.length).toBeGreaterThan(0);
    for (const { src } of drawn) expect(Object.keys(figures)).toContain(src);
  });

  it("has a file, a size, a small copy and alt text for every other picture", () => {
    expect(shot.length).toBeGreaterThan(0);
    for (const { src: address, alt } of shot) {
      const { src, width, srcSet } = parseImage(address);
      expect(width, `${address} needs its size, like "#1600x1000"`).toBeGreaterThan(0);
      expect(files).toContain(src);
      for (const entry of srcSet?.split(", ") ?? []) expect(files).toContain(entry.split(" ")[0]);
      expect(alt, `${address} needs alt text`).toBeTruthy();
    }
  });
});

// Everything a visitor reads that comes from data or markdown.
const siteCopy = [
  JSON.stringify({
    personalInfo,
    experiences,
    education,
    skillCategories,
    achievements,
    certifications,
    projects,
    contributions,
  }),
  ...getAllCaseStudies().map((s) => JSON.stringify(s)),
  ...getAllPosts().map((p) => JSON.stringify(p)),
  ...Object.values(
    import.meta.glob(["/public/**/*.svg", "/index.html"], {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>,
  ),
].join("\n");

// Every text file that ships or sits in the public repo, tests excluded.
const repoText = [
  siteCopy,
  ...Object.values(
    import.meta.glob(["../**/*.{ts,tsx,md,css}", "!../test/**", "/scripts/*", "/README.md"], {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>,
  ),
].join("\n");

/** 32-bit FNV-1a, as 8 hex digits. */
function fnv1a(text: string): string {
  let hash = 0x811c9dc5;
  for (const ch of text) {
    hash ^= ch.codePointAt(0)!;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

describe("site copy", () => {
  it("uses no em-dashes (colons, commas or parentheses instead)", () => {
    const lines = siteCopy.split("\n").filter((line) => line.includes("—"));
    expect(lines).toEqual([]);
  });

  it("never names the confidential client", () => {
    // Hashes of the client's names, so the names themselves never appear in
    // this public repo, not even in a test.
    expect(fnv1a("janyu")).toBe("10dc1160"); // the hash itself still works
    const banned = new Set(["4a44aa87", "9d32cff4"]);
    const words = repoText.toLowerCase().match(/[a-z]+/g) ?? [];
    const hits = words.filter((word) => banned.has(fnv1a(word)));
    expect(hits).toEqual([]);
  });
});
