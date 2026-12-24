import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ContactBand from "@/components/ContactBand";
import FilterButtons from "@/components/FilterButtons";
import ProjectCard from "@/components/ProjectCard";
import ProjectList from "@/components/ProjectList";
import Seo from "@/components/Seo";
import { projectCategories, projects } from "@/data/portfolio";

// A project can carry several labels, so it shows up under each of them.
const filters = [
  { label: "All", count: projects.length },
  ...projectCategories.map((c) => ({
    label: c as string,
    count: projects.filter((p) => p.categories.includes(c)).length,
  })),
];

const Projects = () => {
  // Both live in the URL: ?label= keeps a filtered view shareable, and ?p=
  // points at one project (search links to it).
  const [params, setParams] = useSearchParams();
  const label = filters.find((f) => f.label === params.get("label"))?.label ?? "All";
  const openId = params.get("p");
  const shown = label === "All" ? projects : projects.filter((p) => (p.categories as string[]).includes(label));
  const studies = shown.filter((p) => p.caseStudy);
  const others = shown.filter((p) => !p.caseStudy);

  useEffect(() => {
    if (openId) document.getElementById(`project-${openId}`)?.scrollIntoView({ block: "start" });
  }, [openId]);

  return (
    <>
      <Seo
        title="Projects"
        description="AI and ML projects by Aman Parganiha: production computer vision, LLM systems, research and backends."
        path="/projects"
      />
      <div className="wrap pt-12 lg:pt-20">
        <h1 className="t-page">Projects</h1>
        <p className="t-lede mt-5 max-w-[52ch]">
          Production computer vision, LLM systems, research and backends. The first ones have a full write-up.
        </p>
        <FilterButtons
          name="Filter projects by label"
          options={filters}
          value={label}
          onChange={(next) => setParams(next === "All" ? {} : { label: next }, { replace: true })}
        />

        {studies.length > 0 && (
          <section className="mt-14 lg:mt-16">
            <h2 className="t-section">Case studies</h2>
            <div className="mt-7 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-8 lg:gap-y-20">
              {studies.map((p, i) => {
                // An odd number leaves a gap in two columns, so the first card spans both.
                const wide = i === 0 && studies.length % 2 === 1;
                return (
                  <div key={p.id} id={`project-${p.id}`} className={wide ? "md:col-span-2" : undefined}>
                    <ProjectCard project={p} wide={wide ? "md" : undefined} />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className="mt-20 lg:mt-28">
            <h2 className="t-section mb-7 lg:mb-8">{studies.length > 0 ? "More projects" : "Projects"}</h2>
            <ProjectList key={label} projects={others} openId={openId} />
          </section>
        )}
      </div>
      <ContactBand />
    </>
  );
};

export default Projects;
