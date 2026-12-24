import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import Media from "@/components/Media";
import Title from "@/components/Title";
import { splitTitle } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

const COLUMNS = "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_2.25rem]";

const Outside = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
    {children} <ArrowUpRight size={16} aria-hidden="true" />
  </a>
);

const Row = ({ project, open, onToggle }: { project: Project; open: boolean; onToggle: () => void }) => {
  const id = useId();
  const { name, kind } = splitTitle(project.title);
  const { demo, github, cover, coverAlt, longDescription, results, techStack } = project;

  return (
    <li id={`project-${project.id}`}>
      {/* The button covers the whole row; the links sit above it. */}
      <div className={cn("card group relative grid grid-cols-[minmax(0,1fr)_2.25rem] items-start gap-x-8 gap-y-3 py-7", COLUMNS)}>
        <div>
          <h3 className="t-item">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={open}
              aria-controls={id}
              className="row-title text-balance text-left after:absolute after:inset-0"
            >
              <Title>{name}</Title>
            </button>
          </h3>
          {kind && <p className="t-small mt-1 text-ink-2">{kind}</p>}
        </div>
        <div className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <p className="max-w-[62ch]">{project.description}</p>
          <p className="t-small mt-2 text-ink-2">{techStack.slice(0, 6).join(", ")}</p>
          <p className="relative z-10 mt-3 flex w-fit flex-wrap gap-x-6 gap-y-1 font-semibold">
            {demo?.startsWith("/") && (
              <Link to={demo} className="link">
                Try it live
              </Link>
            )}
            {demo?.startsWith("http") && <Outside href={demo}>Live demo</Outside>}
            {github && <Outside href={github}>Code</Outside>}
          </p>
        </div>
        <span
          className="col-start-2 row-start-1 grid h-9 w-9 place-items-center rounded-full bg-ink/[0.07] transition-colors group-hover:bg-ink group-hover:text-ground lg:col-start-3"
          aria-hidden="true"
        >
          <Plus size={18} className={cn("transition-transform duration-200", open && "rotate-45")} />
        </span>
      </div>
      <div id={id} hidden={!open} className="pb-10">
        <div className={cn("grid gap-x-8 gap-y-7", COLUMNS)}>
          <dl className="space-y-5">
            <div>
              <dt className="t-small text-ink-2">Result</dt>
              <dd className="mt-1 max-w-[44ch] font-medium">{results}</dd>
            </div>
            <div>
              <dt className="t-small text-ink-2">Built with</dt>
              <dd className="mt-1 max-w-[44ch]">{techStack.join(", ")}</dd>
            </div>
          </dl>
          <div>
            <p className="max-w-[64ch]">{longDescription}</p>
            {cover && <Media src={cover} alt={coverAlt} sizes="(min-width: 1024px) 42rem, 100vw" className="mt-7" />}
          </div>
        </div>
      </div>
    </li>
  );
};

/** Projects as rows that open in place. `openId` lets a link open one directly. */
const ProjectList = ({ projects, openId }: { projects: Project[]; openId: string | null }) => {
  const [open, setOpen] = useState<string | null>(openId);
  const [lastLinked, setLastLinked] = useState(openId);
  if (openId !== lastLinked) {
    setLastLinked(openId);
    setOpen(openId);
  }
  return (
    <ul className="rows">
      {projects.map((p) => (
        <Row key={p.id} project={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
      ))}
    </ul>
  );
};

export default ProjectList;
