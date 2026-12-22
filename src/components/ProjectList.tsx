import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import Title from "@/components/Title";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

/** "SayShip: Prompt-to-App Generation Platform" -> its name and what it is. */
const splitTitle = (title: string) => {
  const at = title.indexOf(": ");
  return at === -1 ? { name: title, kind: null } : { name: title.slice(0, at), kind: title.slice(at + 2) };
};

const ROW = "grid gap-x-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_2.5rem]";

const ProjectActions = ({ project }: { project: Project }) => {
  const outside = [
    { href: project.paper, label: "Paper" },
    { href: project.github, label: "Code" },
  ].filter((l) => l.href);

  return (
    <div className="flex flex-wrap gap-2.5">
      {project.caseStudy && (
        <Button asChild size="sm">
          <Link to={project.caseStudy}>Read the case study</Link>
        </Button>
      )}
      {project.demo?.startsWith("/") && (
        <Button asChild size="sm">
          <Link to={project.demo}>Try it live</Link>
        </Button>
      )}
      {project.demo?.startsWith("http") && (
        <Button asChild size="sm">
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            Open the live demo <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Button>
      )}
      {outside.map((l) => (
        <Button key={l.label} asChild size="sm" variant="quiet">
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Button>
      ))}
    </div>
  );
};

interface RowProps {
  project: Project;
  heading: "h2" | "h3";
  open: boolean;
  onToggle: () => void;
}

const Row = ({ project, heading: Heading, open, onToggle }: RowProps) => {
  const id = useId();
  const { name, kind } = splitTitle(project.title);
  const extras = [project.caseStudy ? "Case study" : "", project.demo ? "Live demo" : ""].filter(Boolean);

  return (
    <li id={`project-${project.id}`} data-open={open}>
      <Heading className="font-normal leading-normal tracking-normal">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className={cn(
            ROW,
            "group w-full grid-cols-[minmax(0,1fr)_2.5rem] items-start gap-y-3 py-6 text-left",
          )}
        >
          <span>
            <span className="num t-item row-title block text-balance">
              <Title>{name}</Title>
            </span>
            {kind && <span className="t-small mt-1.5 block font-medium text-ink-2">{kind}</span>}
          </span>
          <span className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <span className="block max-w-[60ch] text-[1.0625rem] leading-normal">{project.description}</span>
            <span className="t-small mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-ink-2">
              {project.categories.join(", ")}
              {extras.map((x) => (
                <span key={x} className="rounded-full bg-ink px-2.5 py-0.5 text-[0.875rem] font-semibold text-ground">
                  {x}
                </span>
              ))}
            </span>
          </span>
          <span
            className="col-start-2 row-start-1 grid h-9 w-9 place-items-center justify-self-end rounded-full bg-sunk transition-colors group-hover:bg-ink group-hover:text-ground lg:col-start-3"
            aria-hidden="true"
          >
            <Plus size={19} className={cn("transition-transform duration-200", open && "rotate-45")} />
          </span>
        </button>
      </Heading>
      <div id={id} hidden={!open} className="pb-9 pt-1">
        <div className={cn(ROW, "gap-y-7")}>
          <div className="lg:order-2">
            <p className="max-w-[62ch]">{project.longDescription}</p>
            <div className="mt-6">
              <ProjectActions project={project} />
            </div>
          </div>
          <dl className="space-y-5 lg:order-1">
            <div>
              <dt className="t-small text-ink-2">Result</dt>
              <dd className="mt-1 max-w-[46ch] font-medium">{project.results}</dd>
            </div>
            <div>
              <dt className="t-small text-ink-2">Built with</dt>
              <dd className="mt-1 max-w-[46ch]">{project.techStack.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </li>
  );
};

/** Projects as an expandable index. `openId` lets a link open one directly. */
const ProjectList = ({
  projects,
  heading = "h3",
  openId = null,
}: {
  projects: Project[];
  heading?: "h2" | "h3";
  openId?: string | null;
}) => {
  const [open, setOpen] = useState<string | null>(openId);
  const [lastLinked, setLastLinked] = useState(openId);
  if (openId !== lastLinked) {
    setLastLinked(openId);
    setOpen(openId);
  }
  return (
    <ul className="rows">
      {projects.map((p) => (
        <Row
          key={p.id}
          project={p}
          heading={heading}
          open={open === p.id}
          onToggle={() => setOpen(open === p.id ? null : p.id)}
        />
      ))}
    </ul>
  );
};

export default ProjectList;
