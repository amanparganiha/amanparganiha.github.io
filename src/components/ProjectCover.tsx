import {
  BarChart3,
  Brain,
  FlaskConical,
  MessagesSquare,
  ScanEye,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/data/portfolio";

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  "Generative AI": Sparkles,
  NLP: MessagesSquare,
  "Computer Vision": ScanEye,
  "Data Science": BarChart3,
  Research: FlaskConical,
  "Reinforcement Learning": Brain,
  "Backend & Systems": Server,
  Tools: Wrench,
};

/** "SayShip: Prompt-to-App Generation Platform" -> "SayShip" */
const shortTitle = (title: string) => title.split(":")[0].trim();

/**
 * Drawn cover for projects without custom art, in the same dark "observatory"
 * style as the SVG thumbnails in public/thumbs, so every card in the grid
 * matches. Fixed colors on purpose: the custom thumbnails are dark in both
 * themes too. Purely decorative; the card's text carries the content.
 */
const ProjectCover = ({ project }: { project: Project }) => {
  const Icon = categoryIcon[project.categories[0]];
  // Nudge the glow per project so neighbouring cards don't look identical.
  const seed = Number(project.id) || 0;
  const glowLeft = 30 + ((seed * 37) % 50);

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0a0e1d] to-[#04060c] p-5"
    >
      <div
        className="pointer-events-none absolute -top-16 h-56 w-56 rounded-full bg-[#7c6cf0]/25 blur-3xl"
        style={{ left: `${glowLeft}%` }}
      />
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-[12%] top-[18%] h-0.5 w-0.5 rounded-full bg-white/50" />
        <span className="absolute left-[46%] top-[10%] h-[3px] w-[3px] rounded-full bg-white/40" />
        <span className="absolute left-[78%] top-[30%] h-0.5 w-0.5 rounded-full bg-white/40" />
        <span className="absolute left-[88%] top-[72%] h-[3px] w-[3px] rounded-full bg-white/30" />
        <span className="absolute left-[30%] top-[60%] h-0.5 w-0.5 rounded-full bg-white/30" />
      </div>

      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8b7cf5]/40 bg-[#1a1f3a]/70">
        <Icon size={24} strokeWidth={1.5} className="text-[#b9adff]" />
      </div>

      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8b7cf5]">
          [ {project.categories.slice(0, 2).join(" · ")} ]
        </p>
        <p className="mt-1.5 line-clamp-2 text-lg font-semibold leading-snug text-[#eef0fa]">
          {shortTitle(project.title)}
        </p>
      </div>
    </div>
  );
};

export default ProjectCover;
