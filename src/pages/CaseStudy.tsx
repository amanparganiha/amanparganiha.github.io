import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Article from "@/components/Article";
import ContactBand from "@/components/ContactBand";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { caseStudyPath, getAllCaseStudies, getCaseStudyBySlug } from "@/lib/caseStudies";
import NotFound from "./NotFound";

const SITE_URL = "https://amanparganiha.github.io";

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;
  if (!study) return <NotFound />;

  const all = getAllCaseStudies();
  const next = all[(all.indexOf(study) + 1) % all.length];

  return (
    <>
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
          url: `${SITE_URL}${caseStudyPath(study.slug)}`,
          author: { "@type": "Person", name: "Aman Parganiha", url: `${SITE_URL}/` },
        }}
      />

      <header className="wrap pt-12 lg:pt-20">
        <h1 className="t-page max-w-[20ch]">{study.title}</h1>
        <p className="t-lede mt-7 max-w-[56ch] text-ink">{study.summary}</p>
        <p className="mt-6 text-ink-2">
          {[study.role, study.period, `${study.readTime} read`].filter(Boolean).join(" · ")}
        </p>
        {study.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-2.5">
            {study.links.map((l) => (
              <Button key={l.href} asChild size="sm" variant="quiet">
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        )}
        {study.metrics.length > 0 && (
          <dl className="mt-12 grid gap-8 border-y-2 border-ink py-9 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {study.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end gap-2.5">
                <dt className="t-small max-w-[28ch] text-ink-2">{m.label}</dt>
                <dd className="num text-[clamp(2.5rem,4.2vw,3.75rem)] leading-none tracking-[-0.05em]">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="py-14 lg:py-20">
        <Article body={study.body} />
        {study.stack.length > 0 && (
          <div className="wrap mt-14 grid gap-x-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <p className="max-w-[44rem] border-t pt-6 lg:col-start-2">
              <span className="text-ink-2">Built with</span> {study.stack.join(", ")}
            </p>
          </div>
        )}
      </div>

      {next !== study && (
        <Link
          to={caseStudyPath(next.slug)}
          className="no-print group block bg-surface"
        >
          <span className="wrap flex items-center justify-between gap-8 py-12 lg:py-16">
            <span>
              <span className="block font-medium text-ink-2">Next case study</span>
              <span className="num mt-3 block max-w-[24ch] text-balance text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.06] tracking-[-0.04em]">
                {next.title}
              </span>
            </span>
            <ArrowRight className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:translate-x-2 lg:h-14 lg:w-14" strokeWidth={2.25} aria-hidden="true" />
          </span>
        </Link>
      )}
      <ContactBand />
    </>
  );
};

export default CaseStudy;
