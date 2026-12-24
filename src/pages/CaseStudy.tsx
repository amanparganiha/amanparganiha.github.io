import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Article from "@/components/Article";
import ContactBand from "@/components/ContactBand";
import Media from "@/components/Media";
import Seo from "@/components/Seo";
import Title from "@/components/Title";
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

      <header className="wrap pt-10 lg:pt-16">
        <Link to="/projects" className="link inline-flex items-center gap-1.5 font-semibold">
          <ArrowLeft size={17} aria-hidden="true" /> All projects
        </Link>
        <div className="mt-7 grid gap-x-16 gap-y-9 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div>
            <h1 className="t-page max-w-[21ch]">
              <Title>{study.title}</Title>
            </h1>
            <p className="t-lede mt-6 max-w-[56ch] text-ink">{study.summary}</p>
          </div>
          <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-5 text-balance sm:grid-cols-3 lg:grid-cols-1 lg:pt-3">
            <div>
              <dt className="t-small text-ink-2">Role</dt>
              <dd className="font-medium">{study.role}</dd>
            </div>
            {study.client && (
              <div>
                <dt className="t-small text-ink-2">Client</dt>
                <dd className="text-balance font-medium">{study.client}</dd>
              </div>
            )}
            <div>
              <dt className="t-small text-ink-2">When</dt>
              <dd className="font-medium">{study.period}</dd>
            </div>
            {study.links.length > 0 && (
              <div>
                <dt className="t-small text-ink-2">Links</dt>
                {study.links.map((l) => (
                  <dd key={l.href} className="font-medium">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                      {l.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </dd>
                ))}
              </div>
            )}
          </dl>
        </div>
        {study.cover && (
          <figure className="mt-12 lg:mt-14">
            <Media src={study.cover} alt={study.coverAlt} sizes="(min-width: 1344px) 77rem, 100vw" />
            {study.coverCaption && <figcaption className="t-small mt-3 max-w-[70ch] text-ink-2">{study.coverCaption}</figcaption>}
          </figure>
        )}
        {study.metrics.length > 0 && (
          <dl className="mt-10 grid gap-x-10 gap-y-6 border-t pt-7 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {study.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className="t-small max-w-[30ch] text-ink-2">{m.label}</dt>
                <dd className="num text-[1.625rem] leading-tight">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="pt-16 lg:pt-24">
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
        <nav aria-label="Next case study" className="no-print wrap mt-16 lg:mt-24">
          <Link to={caseStudyPath(next.slug)} className="card group flex items-center justify-between gap-8 border-y py-9 lg:py-11">
            <span>
              <span className="block text-ink-2">Next case study</span>
              <span className="num t-section row-title mt-2 block text-balance">
                <Title>{next.title}</Title>
              </span>
            </span>
            <ArrowRight className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
          </Link>
        </nav>
      )}
      <ContactBand />
    </>
  );
};

export default CaseStudy;
