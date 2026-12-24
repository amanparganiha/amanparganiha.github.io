import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactBand from "@/components/ContactBand";
import ProjectCard from "@/components/ProjectCard";
import Seo from "@/components/Seo";
import {
  contributions,
  education,
  experiences,
  featuredProjects,
  personalInfo,
  projects,
  skillCategories,
} from "@/data/portfolio";
import { projectsById } from "@/lib/projects";
import { formatDate, getAllPosts } from "@/lib/posts";

const More = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="link inline-flex items-center gap-1.5 font-semibold">
    {children} <ArrowRight size={17} aria-hidden="true" />
  </Link>
);

/** Heading on the left, content on the right; stacked on a phone. */
const SPLIT = "grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)]";

/** One job or degree. */
const Entry = ({ title, place, period, children }: { title: string; place: string; period: string; children?: ReactNode }) => (
  <li className="grid gap-x-10 gap-y-1 py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
    <h3 className="t-item">{title}</h3>
    <p className="text-ink-2 sm:row-span-2 sm:pt-0.5 sm:text-right">{period}</p>
    <p className="font-medium text-ink-2">{place}</p>
    {children && <p className="mt-2.5 max-w-[64ch] sm:col-span-2">{children}</p>}
  </li>
);

const [firstName, lastName] = personalInfo.name.split(" ");
const [lead, ...others] = projectsById(featuredProjects);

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
    <section className="dark wall relative -mt-[var(--header)] overflow-hidden text-ink lg:h-[min(47rem,100svh)] lg:min-h-[36rem]">
      <img
        src="/portrait.webp"
        srcSet="/portrait.webp 1x, /portrait-2x.webp 2x"
        alt="Aman Parganiha, in a white shirt"
        width={812}
        height={816}
        {...{ fetchpriority: "high" } /* React 18 only knows the lowercase spelling */}
        className="portrait"
      />
      <div className="wrap relative flex flex-col pb-[28rem] pt-[calc(var(--header)+2rem)] lg:h-full lg:justify-center lg:pb-0 lg:pt-[var(--header)]">
        <p className="text-[clamp(1.125rem,1.5vw,1.375rem)] font-medium">{personalInfo.title}</p>
        <h1 className="t-hero mt-3 lg:mt-4">
          {firstName} <br />
          {lastName}
        </h1>
        <p className="mt-6 max-w-[33rem] text-[clamp(1.0625rem,1.35vw,1.1875rem)] leading-[1.6] [text-wrap:balance] lg:mt-8 lg:max-w-[min(34rem,42vw)]">
          {personalInfo.heroSub}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/projects">See the projects</Link>
            </Button>
            <Button asChild variant="quiet">
              <Link to="/resume">Resume</Link>
            </Button>
          </div>
          <p className="flex gap-5 font-medium">
            <a className="link" href={personalInfo.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link" href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>

    <section className="wrap pt-20 lg:pt-28">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 lg:mb-10">
        <h2 className="t-section">Selected work</h2>
        <More to="/projects">All {projects.length} projects</More>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-y-20">
        <div className="lg:col-span-6">
          <ProjectCard project={lead} wide="lg" />
        </div>
        {others.map((p, i) => (
          <div key={p.id} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <ProjectCard project={p} />
          </div>
        ))}
      </div>
    </section>

    <section className="wrap pt-24 lg:pt-32">
      <div className={SPLIT}>
        <div className="lg:pt-[1.1rem]">
          <h2 className="t-section">Experience</h2>
          <p className="mt-3">
            <More to="/resume">Full resume</More>
          </p>
        </div>
        <ul className="rows">
          {experiences.map((e) => (
            <Entry key={e.company} title={e.role} place={[e.company, e.location].filter(Boolean).join(", ")} period={e.period}>
              {e.description}
            </Entry>
          ))}
        </ul>
        <h2 className="t-section mt-8 lg:mt-[3.1rem]">Education</h2>
        <ul className="rows lg:mt-8">
          {education.slice(0, 2).map((e) => (
            <Entry key={e.degree} title={e.degree} place={[e.school, e.details].filter(Boolean).join(", ")} period={e.period} />
          ))}
        </ul>
      </div>
    </section>

    <section className="mt-24 bg-surface py-20 lg:mt-32 lg:py-28">
      <div className={`wrap ${SPLIT}`}>
        <h2 className="t-section">About</h2>
        <div>
          <div className="max-w-[44rem] space-y-5 text-[clamp(1.125rem,1.4vw,1.25rem)] leading-[1.6]">
            {personalInfo.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {skillCategories.map((c) => (
              <div key={c.category}>
                <dt className="font-semibold">{c.category}</dt>
                <dd className="mt-1 text-ink-2">{c.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <section className="wrap grid gap-x-16 gap-y-20 pt-24 lg:grid-cols-2 lg:pt-32">
      <div>
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="t-section">Open source</h2>
          <More to="/open-source">Every pull request</More>
        </div>
        <ul className="rows">
          {contributions.map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="block py-5">
                <h3 className="t-item row-title">{c.title}</h3>
                <p className="mt-1 text-ink-2">Merged into {c.name}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="t-section">Writing</h2>
          <More to="/blogs">All posts</More>
        </div>
        <ul className="rows">
          {getAllPosts()
            .slice(0, 3)
            .map((post) => (
              <li key={post.slug}>
                <Link to={`/blogs/${post.slug}`} className="block py-5">
                  <h3 className="t-item row-title">{post.title}</h3>
                  <p className="mt-1 text-ink-2">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readTime} read
                  </p>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>

    <ContactBand />
  </>
);

export default Index;
