import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import {
  achievements,
  certifications,
  education,
  experiences,
  personalInfo,
  skillCategories,
} from "@/data/portfolio";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-x-16 gap-y-6 border-t py-11 lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-14 print:block print:py-4">
    <h2 className="text-[1.5rem] lg:sticky lg:top-28 lg:self-start print:mb-2">{title}</h2>
    <div className="max-w-[52rem]">{children}</div>
  </section>
);

const Verify = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link no-print inline-flex items-center gap-1 font-semibold">
    {children} <ArrowUpRight size={15} aria-hidden="true" />
  </a>
);

const Resume = () => (
  <>
    <Seo
      title="Resume"
      description="Experience, education, skills and certifications of Aman Parganiha, AI & Software Engineer."
      path="/resume"
    />
    <div className="wrap pb-16 pt-12 lg:pt-20">
      <header className="pb-12 lg:pb-14 print:pb-4">
        <h1 className="t-page">
          <span className="print:hidden">Resume</span>
          <span className="hidden print:inline">{personalInfo.name}</span>
        </h1>
        <p className="t-lede mt-5 max-w-[56ch] print:mt-2 print:max-w-none">{personalInfo.tagline}</p>
        <p className="hidden print:block">
          {personalInfo.email} · amanparganiha.github.io · {personalInfo.social.github}
        </p>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href="/resume.pdf" download="Aman_Parganiha_Resume.pdf">
              <Download size={18} aria-hidden="true" /> Download PDF
            </a>
          </Button>
          <Button variant="quiet" onClick={() => window.print()}>
            <Printer size={18} aria-hidden="true" /> Print this page
          </Button>
        </div>
      </header>

      <Section title="Experience">
        <ol className="space-y-12 print:space-y-4">
          {experiences.map((e) => (
            <li key={e.company}>
              <h3 className="t-item">
                {e.role}, {e.company}
              </h3>
              <p className="mt-2 text-ink-2">{[e.period, e.location].filter(Boolean).join(" · ")}</p>
              <p className="mt-4 print:text-base">{e.description}</p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-ink-2 print:space-y-1">
                {e.highlights.map((h) => (
                  <li key={h} className="pl-1.5">
                    {h}
                  </li>
                ))}
              </ul>
              {e.caseStudy && (
                <p className="no-print mt-6">
                  <Link to={e.caseStudy} className="link inline-flex items-center gap-1.5 font-semibold">
                    Read the case study <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Education">
        <ol className="space-y-8 print:space-y-2">
          {education.map((e) => (
            <li key={e.degree} className="break-inside-avoid">
              <h3 className="t-item">{e.degree}</h3>
              <p className="mt-1.5">{e.school}</p>
              <p className="text-ink-2">{[e.period, e.details].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Skills">
        <dl className="space-y-6 print:space-y-1">
          {skillCategories.map((c) => (
            <div key={c.category} className="grid break-inside-avoid gap-x-8 gap-y-1 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="font-semibold">{c.category}</dt>
              <dd>{c.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Achievements">
        <ul className="space-y-6 print:space-y-1">
          {achievements.map((a) => (
            <li key={a.title} className="break-inside-avoid">
              <p className="font-semibold">{a.title}</p>
              {a.detail && <p>{a.detail}</p>}
              {a.url && <Verify href={a.url}>See the profile</Verify>}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Certifications">
        <ul>
          {certifications.map((c) => (
            <li
              key={c.name}
              className="grid break-inside-avoid gap-x-8 gap-y-0.5 border-t py-4 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,1fr)_6rem_5rem] print:border-0 print:py-0.5"
            >
              <p>
                <span className="font-semibold">{c.name}</span>, {c.issuer}
              </p>
              <p className="text-ink-2">{c.date}</p>
              {c.url && <Verify href={c.url}>Verify</Verify>}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  </>
);

export default Resume;
