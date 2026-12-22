import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import PostList from "@/components/PostList";
import Merged from "@/components/Merged";
import Title from "@/components/Title";
import ContactBand from "@/components/ContactBand";
import { achievements, education, experiences, personalInfo, projects, type Project } from "@/data/portfolio";
import { getAllPosts } from "@/lib/posts";

const LINK = "link inline-flex items-center gap-1.5 font-semibold";

const Section = ({ title, more, children }: { title: string; more: ReactNode; children: ReactNode }) => (
  <section className="wrap pt-20 lg:pt-28">
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-11">
      <h2 className="t-section">{title}</h2>
      {more}
    </div>
    {children}
  </section>
);

const More = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className={LINK}>
    {children} <ArrowRight size={18} aria-hidden="true" />
  </Link>
);

/** One featured project: its headline number, what it is, and where to go next. */
const Work = ({ project }: { project: Project }) => {
  const { headline, title, description, caseStudy, demo, github } = project;
  return (
    <li className="grid gap-x-12 gap-y-4 py-8 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)_minmax(0,24rem)] lg:py-10">
      {headline && (
        <p>
          <span className="num block text-[clamp(2.75rem,4.2vw,3.75rem)] leading-[0.95] tracking-[-0.05em]">
            {headline.value}
          </span>
          <span className="t-small mt-3 block max-w-[24ch] font-medium text-ink-2">{headline.label}</span>
        </p>
      )}
      <h3 className="t-item max-w-[20ch] md:row-span-2 lg:row-span-1">
        <Title>{title}</Title>
      </h3>
      <div className="md:col-start-2 lg:col-start-3">
        <p>{description}</p>
        <p className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2">
          {caseStudy && <More to={caseStudy}>Case study</More>}
          {demo?.startsWith("/") && <More to={demo}>Try it live</More>}
          {!caseStudy && github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={LINK}>
              Code <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </p>
      </div>
    </li>
  );
};

const [firstName, lastName] = personalInfo.name.split(" ");

const Index = () => (
  <>
    <Seo
      title={personalInfo.title}
      description={personalInfo.tagline}
      path="/"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: personalInfo.name,
        jobTitle: personalInfo.title,
        url: "https://amanparganiha.github.io/",
        image: `https://amanparganiha.github.io${personalInfo.photo}`,
        email: `mailto:${personalInfo.email}`,
        worksFor: { "@type": "Organization", name: "Janyu Tech" },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "IIIT Naya Raipur" },
          { "@type": "CollegeOrUniversity", name: "Shri Shankaracharya Technical Campus Bhilai" },
        ],
        knowsAbout: [
          "Computer Vision",
          "Machine Learning",
          "Large Language Models",
          "Retrieval-Augmented Generation",
          "Backend Engineering",
        ],
        sameAs: Object.values(personalInfo.social),
      }}
    />

    {/* The header sits on top of the wall (see Navbar), hence the negative margin. */}
    <section className="dark wall relative -mt-[var(--header)] overflow-hidden text-ink lg:h-[min(52rem,100svh)] lg:min-h-[38rem]">
      <img
        src="/portrait.webp"
        alt="Aman Parganiha, in a white shirt against a grey wall"
        width={2442}
        height={886}
        {...{ fetchpriority: "high" } /* React 18 only knows the lowercase spelling */}
        className="portrait"
      />
      <div className="portrait-shade" />
      <div className="wrap relative flex flex-col pb-[28rem] pt-[calc(var(--header)+2.5rem)] lg:h-full lg:justify-center lg:pb-0 lg:pt-[var(--header)]">
        <h1 className="t-hero">
          {firstName} <br />
          {lastName}
        </h1>
        <p className="mt-7 max-w-[34rem] text-[clamp(1.15rem,1.5vw,1.35rem)] leading-normal lg:mt-9 lg:max-w-[min(32rem,40vw)]">
          {personalInfo.heroSub}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/projects">See the projects</Link>
          </Button>
          <Button asChild variant="quiet">
            <Link to="/resume">Resume</Link>
          </Button>
        </div>
      </div>
    </section>

    <Section title="Selected work" more={<More to="/projects">All {projects.length} projects</More>}>
      <ul className="rows">
        {projects
          .filter((p) => p.headline)
          .map((p) => (
            <Work key={p.id} project={p} />
          ))}
      </ul>
    </Section>

    <Section title="Experience" more={<More to="/resume">Full resume</More>}>
      <ul className="rows">
        {experiences.map((e) => (
          <li
            key={e.company}
            className="grid gap-x-12 gap-y-3 py-8 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)_minmax(0,24rem)] lg:py-10"
          >
            <p className="font-medium text-ink-2">{e.period}</p>
            <h3 className="t-item">
              {e.role}
              <span className="block text-ink-2">{e.company}</span>
            </h3>
            <p className="md:col-start-2 lg:col-start-3">{e.description}</p>
          </li>
        ))}
      </ul>
    </Section>

    <section className="mt-24 bg-surface py-20 lg:mt-32 lg:py-28">
      <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <h2 className="t-section">About</h2>
        <div>
          <div className="max-w-[44rem] space-y-5 text-[clamp(1.15rem,1.6vw,1.45rem)] leading-normal">
            {personalInfo.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid max-w-[60rem] gap-x-10 gap-y-7 sm:grid-cols-3">
            {[
              { term: "Now", detail: `${experiences[0].role}, ${experiences[0].company}` },
              { term: "Studying", detail: `M.Tech in CSE (AI/ML), ${education[0].school}` },
              { term: "Ranked", detail: `${achievements[0].title} of 210,000 candidates` },
            ].map((f) => (
              <div key={f.term}>
                <dt className="t-small text-ink-2">{f.term}</dt>
                <dd className="mt-1 text-lg font-semibold leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <Section
      title="Merged into matplotlib and JupyterLab"
      more={<More to="/open-source">Every pull request</More>}
    >
      <Merged />
      <div className="panel mt-12 p-5 sm:p-8">
        <ContributionHeatmap />
      </div>
    </Section>

    <Section title="Writing" more={<More to="/blogs">All posts</More>}>
      <PostList posts={getAllPosts().slice(0, 3)} />
    </Section>

    <ContactBand />
  </>
);

export default Index;
