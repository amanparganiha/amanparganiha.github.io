import { projects, type Project } from "@/data/portfolio";

/** "SayShip: Multi-Agent Prompt-to-App Generator" -> its name and what it is. */
export function splitTitle(title: string): { name: string; kind?: string } {
  const at = title.indexOf(": ");
  return at === -1 ? { name: title } : { name: title.slice(0, at), kind: title.slice(at + 2) };
}

/** Where a project's card leads: its case study, else its own demo page, else the code. */
export const projectLink = (p: Project) => p.caseStudy ?? p.demo ?? p.github ?? `/projects?p=${p.id}`;

export function projectsById(ids: string[]): Project[] {
  return ids.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => !!p);
}
