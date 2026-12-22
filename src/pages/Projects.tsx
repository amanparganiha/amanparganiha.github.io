import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ContactBand from "@/components/ContactBand";
import FilterButtons from "@/components/FilterButtons";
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
  // opens one project (search links to it).
  const [params, setParams] = useSearchParams();
  const label = filters.find((f) => f.label === params.get("label"))?.label ?? "All";
  const openId = params.get("p");
  const shown = label === "All" ? projects : projects.filter((p) => (p.categories as string[]).includes(label));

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
      <div className="wrap pb-24 pt-12 lg:pt-20">
        <h1 className="t-page">Projects</h1>
        <p className="t-lede mt-6 max-w-[52ch]">
          {projects.length} systems, studies and prototypes. Open any row for how it works and what came out of it.
        </p>
        <FilterButtons
          name="Filter projects by label"
          options={filters}
          value={label}
          onChange={(next) => setParams(next === "All" ? {} : { label: next }, { replace: true })}
        />
        <div className="mt-8">
          <ProjectList key={label} projects={shown} heading="h2" openId={openId} />
        </div>
      </div>
      <ContactBand />
    </>
  );
};

export default Projects;
