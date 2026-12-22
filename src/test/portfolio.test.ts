import { describe, it, expect } from "vitest";
import {
  achievements,
  certifications,
  contributions,
  education,
  experiences,
  personalInfo,
  projectCategories,
  projects,
  skillCategories,
} from "@/data/portfolio";
import { caseStudyPath, getAllCaseStudies } from "@/lib/caseStudies";
import { getAllPosts } from "@/lib/posts";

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

  it("gives every home page project a headline number and somewhere to go", () => {
    const selected = projects.filter((p) => p.headline);
    expect(selected.length).toBeGreaterThanOrEqual(4);
    for (const p of selected) {
      expect(p.headline!.value).toMatch(/\d/);
      expect(p.headline!.label).not.toBe("");
      expect(p.caseStudy ?? p.demo ?? p.github, `${p.title} needs a link`).toBeTruthy();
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
