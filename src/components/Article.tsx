import { Children, isValidElement, useEffect, useState, type ReactElement, type ReactNode } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import Media from "@/components/Media";
import { cn } from "@/lib/utils";
import { getHeadings, slugify } from "@/lib/markdown";

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((c) => (isValidElement(c) ? textOf((c as ReactElement<{ children?: ReactNode }>).props.children) : String(c)))
    .join("");

const CopyCode = ({ children }: { children?: ReactNode }) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <div className="relative">
      <pre tabIndex={0} className="max-sm:!pt-14">
        {children}
      </pre>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(textOf(children)).then(() => setCopied(true))}
        className="absolute right-2 top-2 rounded-full bg-sunk px-3.5 py-1.5 text-sm font-semibold hover:bg-ink hover:text-ground"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
};

const components: Components = {
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  // A lone image becomes a <figure>, which can't live inside a <p>.
  p: ({ node, children }) => {
    const kids = node?.children ?? [];
    const only = kids.length === 1 ? kids[0] : null;
    return only?.type === "element" && only.tagName === "img" ? <>{children}</> : <p>{children}</p>;
  },
  // ![what it shows](address "caption"); the address can be a drawn figure.
  img: ({ src = "", alt = "", title }) => (
    <figure className="not-prose my-10">
      <Media src={src} alt={alt} sizes="(min-width: 1024px) 59rem, 100vw" />
      <figcaption className="t-small mt-3 max-w-[60ch] text-ink-2">{title ?? alt}</figcaption>
    </figure>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Table, scrolls sideways on small screens">
      <table>{children}</table>
    </div>
  ),
  pre: ({ children }) => <CopyCode>{children}</CopyCode>,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link to={href}>{children}</Link>
    ) : href.startsWith("#") ? (
      <a href={href}>{children}</a>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
};

/** Markdown body with a table of contents that follows the reader on wide screens. */
const Article = ({ body }: { body: string }) => {
  const headings = getHeadings(body);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = getHeadings(body)
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    const onScroll = () => {
      const passed = els.filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.3);
      setActive(passed.length ? passed[passed.length - 1].id : null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [body]);

  return (
    <div className="wrap grid gap-x-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="no-print hidden lg:block">
        <nav aria-label="On this page" className="sticky top-28">
          <ul className="space-y-1">
            {headings.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  aria-current={active === h.id ? "location" : undefined}
                  className={cn(
                    "block py-1.5 text-[0.9688rem] leading-snug transition-colors",
                    active === h.id ? "font-bold text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article className="article prose-site min-w-0">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {body}
        </ReactMarkdown>
      </article>
    </div>
  );
};

export default Article;
