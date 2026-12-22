import { GitMerge } from "lucide-react";
import { contributions } from "@/data/portfolio";

/** Curated pull requests, each linking to the PR itself. */
const Merged = () => (
  <ul className="rows">
    {contributions.map((c) => (
      <li key={c.url}>
        <a
          href={c.url}
          target="_blank"
          rel="noopener noreferrer"
          className="grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
        >
          <span>
            <span className="num t-item row-title block">{c.repo.split("/")[1]}</span>
            <span className="t-small mt-2 inline-flex items-center gap-1.5 font-semibold capitalize">
              <GitMerge size={16} aria-hidden="true" /> {c.status}
            </span>
          </span>
          <span>
            <span className="block max-w-[60ch] font-semibold">{c.title}</span>
            <span className="mt-1.5 block max-w-[60ch]">{c.description}</span>
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export default Merged;
