import { Link, useParams } from "react-router-dom";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Clock, ExternalLink, FileText, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/FadeIn";
import Seo from "@/components/Seo";
import StatTile from "@/components/StatTile";
import GlassCard from "@/components/home/GlassCard";
import {
  caseStudyPath,
  getAllCaseStudies,
  getCaseStudyBySlug,
  type CaseStudyLink,
} from "@/lib/caseStudies";

const SITE_URL = "https://amanparganiha.github.io";

// Static class names so Tailwind keeps them in the build.
const metricCols: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const linkIcon = (link: CaseStudyLink) => {
  if (link.href.includes("github.com")) return Github;
  if (/paper|report/i.test(link.label)) return FileText;
  return ExternalLink;
};

// Markdown renderers. Images become captioned figures (the alt text doubles as
// the caption); spans keep the markup valid inside the <p> markdown wraps
// around an image. Raster figures sit on white, since they are light plots.
const markdown: Components = {
  img: ({ src, alt }) => {
    const isSvg = typeof src === "string" && src.endsWith(".svg");
    return (
      <span className="not-prose my-8 block">
        <img
          src={src}
          alt={alt ?? ""}
          loading="lazy"
          className={
            isSvg
              ? "block w-full rounded-2xl"
              : "block w-full rounded-xl border border-border/60 bg-white p-2"
          }
        />
        {alt && (
          <span className="mt-2 block text-center text-xs leading-relaxed text-muted-foreground">
            {alt}
          </span>
        )}
      </span>
    );
  },
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  a: ({ href, children }) => {
    const external = !!href && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
};

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!study) {
    return (
      <div className="py-16 md:py-24">
        <Seo title="Case study not found" description="This case study could not be found." />
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Case study not found</h1>
          <p className="text-muted-foreground mb-8">
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <Button asChild variant="outline">
            <Link to="/projects">
              <ArrowLeft size={16} className="mr-1" /> All projects
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const others = getAllCaseStudies().filter((c) => c.slug !== study.slug);
  const url = `${SITE_URL}${caseStudyPath(study.slug)}`;

  return (
    <div className="py-16 md:py-24">
      <Seo
        title={study.title}
        description={study.summary}
        path={caseStudyPath(study.slug)}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.title,
          description: study.summary,
          url,
          author: { "@type": "Person", name: "Aman Parganiha", url: `${SITE_URL}/` },
        }}
      />
      <div className="mx-auto max-w-3xl px-6">
        <Button asChild variant="ghost" size="sm" className="mb-8">
          <Link to="/projects">
            <ArrowLeft size={16} className="mr-1" /> All projects
          </Link>
        </Button>

        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary/80">
            [ Case study ]
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{study.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{study.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {study.role && <span className="font-medium text-foreground">{study.role}</span>}
            {study.period && (
              <>
                <span aria-hidden="true">·</span>
                <span>{study.period}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {study.readTime} read
            </span>
          </div>

          {study.stack.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {study.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </FadeIn>

        {study.metrics.length > 0 && (
          <FadeIn delay={0.05}>
            <div className={`mt-10 grid grid-cols-2 gap-3 ${metricCols[study.metrics.length] ?? ""}`}>
              {study.metrics.map((m) => (
                <StatTile key={m.label} value={m.value} label={m.label} />
              ))}
            </div>
          </FadeIn>
        )}

        {study.links.length > 0 && (
          <FadeIn delay={0.08}>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.links.map((link) => {
                const Icon = linkIcon(link);
                return (
                  <Button key={link.href} variant="outline" size="sm" asChild>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <Icon size={14} className="mr-1" /> {link.label}
                    </a>
                  </Button>
                );
              })}
            </div>
          </FadeIn>
        )}

        <FadeIn delay={0.1}>
          <article className="prose prose-neutral dark:prose-invert mt-12 max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdown}>
              {study.body}
            </ReactMarkdown>
          </article>
        </FadeIn>

        {others.length > 0 && (
          <section className="mt-16 border-t border-border/50 pt-10">
            <h2 className="mb-6 text-xl font-semibold">More case studies</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((c) => (
                <Link key={c.slug} to={caseStudyPath(c.slug)} className="block h-full">
                  <GlassCard hover className="flex h-full flex-col p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {c.role}
                    </p>
                    <h3 className="mt-2 font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{c.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary">
                      Read <ArrowRight size={14} />
                    </span>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CaseStudy;
