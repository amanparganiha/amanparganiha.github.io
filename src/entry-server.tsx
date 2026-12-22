import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { preloadPage } from "@/routes";
import { personalInfo } from "@/data/portfolio";
import { caseStudyPath, getAllCaseStudies } from "@/lib/caseStudies";
import { getAllPosts } from "@/lib/posts";

interface HeadTags {
  title: { toString(): string };
  meta: { toString(): string };
  link: { toString(): string };
  script: { toString(): string };
}

/** Renders one route to HTML. Used at build time by scripts/prerender.mjs. */
export async function render(path: string): Promise<{ html: string; head: string }> {
  await preloadPage(path);
  const helmetContext: { helmet?: HeadTags } = {};
  const html = renderToString(
    <StaticRouter location={path} future={{ v7_relativeSplatPath: true }}>
      <App helmetContext={helmetContext as Record<string, unknown>} />
    </StaticRouter>,
  );
  const h = helmetContext.helmet;
  const head = h ? [h.title, h.meta, h.link, h.script].map(String).filter(Boolean).join("\n    ") : "";
  return { html, head };
}

/** Every page of the site, with the title drawn on its link preview. */
export const pages: { path: string; title: string; kind: string }[] = [
  { path: "/", title: personalInfo.name, kind: "I build AI systems that ship" },
  { path: "/projects", title: "Projects", kind: "AI, ML and backend work" },
  { path: "/projects/air-canvas", title: "Draw in the air", kind: "Live hand-tracking demo" },
  { path: "/resume", title: "Resume", kind: personalInfo.title },
  { path: "/open-source", title: "Merged into matplotlib and JupyterLab", kind: "Open source" },
  { path: "/blogs", title: "Blog", kind: "Evaluation, vision, LLMs" },
  { path: "/contact", title: "Contact", kind: "Freelance and full-time" },
  ...getAllCaseStudies().map((c) => ({ path: caseStudyPath(c.slug), title: c.title, kind: "Case study" })),
  ...getAllPosts().map((p) => ({ path: `/blogs/${p.slug}`, title: p.title, kind: `Blog, ${p.readTime} read` })),
];
