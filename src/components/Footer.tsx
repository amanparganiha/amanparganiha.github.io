import { Link } from "react-router-dom";
import { githubUsername, personalInfo } from "@/data/portfolio";

const elsewhere = [
  { label: "GitHub", href: personalInfo.social.github },
  { label: "LinkedIn", href: personalInfo.social.linkedin },
  { label: "Kaggle", href: personalInfo.social.kaggle },
  { label: "LeetCode", href: personalInfo.social.leetcode },
];

const Footer = () => (
  <footer className="no-print mt-auto border-t">
    <div className="wrap flex flex-col gap-6 py-10 text-[0.9375rem] md:flex-row md:items-baseline md:justify-between">
      <p className="text-ink-2">
        © {new Date().getFullYear()} {personalInfo.name}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {elsewhere.map((l) => (
          <li key={l.label}>
            <a className="link" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <Link className="link" to="/contact">
            Email
          </Link>
        </li>
        <li>
          <a className="link" href="/rss.xml">
            RSS
          </a>
        </li>
        <li>
          <a
            className="link"
            href={`https://github.com/${githubUsername}/${githubUsername}.github.io`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source of this site
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
