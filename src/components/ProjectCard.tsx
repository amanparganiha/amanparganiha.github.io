import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Media from "@/components/Media";
import Title from "@/components/Title";
import { projectLink, splitTitle } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

/** A project with its picture. The whole card is one link, to its case study. */
const ProjectCard = ({
  project,
  wide,
  heading: Heading = "h3",
}: {
  project: Project;
  /** Picture and text side by side, from this screen size up. */
  wide?: "md" | "lg";
  heading?: "h2" | "h3";
}) => (
  <article
    className={cn(
      "card group relative",
      wide === "md" && "md:grid md:grid-cols-2 md:items-center md:gap-x-8",
      wide && "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-x-14",
    )}
  >
    {project.cover && (
      <Media card src={project.cover} alt={project.coverAlt} sizes="(min-width: 1024px) 38rem, (min-width: 768px) 50vw, 100vw" />
    )}
    <div className={cn("mt-5", wide === "md" && "md:mt-0", wide && "lg:mt-0")}>
      <p className="t-small text-ink-2">{project.context}</p>
      <Heading className={cn("t-item mt-1", wide && "lg:mt-2 lg:text-[2.125rem] lg:leading-[1.1] lg:tracking-[-0.03em]")}>
        <Link to={projectLink(project)} className="row-title after:absolute after:inset-0 after:rounded-panel">
          <Title>{splitTitle(project.title).name}</Title>
        </Link>{" "}
        <ArrowRight
          className="inline h-[0.85em] w-[0.85em] -translate-y-px text-ink-2 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Heading>
      <p className={cn("mt-2.5", wide && "lg:mt-4 lg:text-lg")}>{project.description}</p>
      <p className={cn("mt-2.5", wide && "lg:mt-4 lg:text-lg")}>{project.outcome}</p>
      <p className={cn("t-small mt-3 text-ink-2", wide && "lg:mt-5")}>{project.techStack.slice(0, 5).join(", ")}</p>
    </div>
  </article>
);

export default ProjectCard;
