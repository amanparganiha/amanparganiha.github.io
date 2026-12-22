import { Helmet } from "react-helmet-async";

const SITE_URL = "https://amanparganiha.github.io";

interface SeoProps {
  title: string;
  description: string;
  /** Path-only canonical, e.g. "/blogs". Leave out for error pages. */
  path?: string;
  type?: "website" | "article";
  /** schema.org structured data, rendered as application/ld+json. */
  jsonLd?: Record<string, unknown>;
}

/** "/work/livejepa" -> "/og/work-livejepa.png"; scripts/prerender.mjs draws the images. */
const previewImage = (path = "/") =>
  `${SITE_URL}/og/${path.replace(/^\//, "").replace(/\//g, "-") || "home"}.png`;

const Seo = ({ title, description, path, type = "website", jsonLd }: SeoProps) => {
  const fullTitle = path === "/" ? `Aman Parganiha | ${title}` : `${title} | Aman Parganiha`;
  const url = `${SITE_URL}${path ?? "/"}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {path ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}

      <meta property="og:site_name" content="Aman Parganiha" />
      <meta property="og:title" content={path === "/" ? fullTitle : title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={previewImage(path)} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default Seo;
