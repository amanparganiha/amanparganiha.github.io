import { githubUsername } from "@/data/portfolio";

export interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface PullRequest {
  id: number;
  number: number;
  title: string;
  html_url: string;
  state: "open" | "closed";
  created_at: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
}

const API = "https://api.github.com";

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

/** Most recently pushed repositories, without forks and the profile README's own. */
export async function fetchRecentRepos(limit = 6): Promise<Repo[]> {
  const repos = await getJson<Repo[]>(
    `${API}/users/${githubUsername}/repos?sort=pushed&per_page=30`
  );
  return repos.filter((r) => !r.fork && r.name !== githubUsername).slice(0, limit);
}

/** All pull requests authored by the user across GitHub, most recently updated first. */
export async function fetchPullRequests(limit = 30): Promise<PullRequest[]> {
  const data = await getJson<{ items: PullRequest[] }>(
    `${API}/search/issues?q=author:${githubUsername}+type:pr&sort=updated&order=desc&per_page=${limit}`
  );
  return data.items ?? [];
}

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // GitHub's own intensity bucket
}

export interface ContributionCalendar {
  total: number;
  days: ContributionDay[];
}

/**
 * The last year of the contribution calendar (the green squares on a GitHub
 * profile). GitHub has no unauthenticated API for it, so this reads a public
 * mirror that serves it as JSON with open CORS.
 */
export async function fetchContributions(): Promise<ContributionCalendar> {
  const data = await getJson<{
    total?: { lastYear?: number };
    contributions?: ContributionDay[];
  }>(`https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`);
  const days = data.contributions ?? [];
  if (days.length === 0) throw new Error("No contribution data");
  const total = data.total?.lastYear ?? days.reduce((sum, d) => sum + d.count, 0);
  return { total, days };
}

/** "owner/repo" derived from a repository_url like https://api.github.com/repos/owner/repo */
export function repoFromUrl(repositoryUrl: string): string {
  return repositoryUrl.replace(`${API}/repos/`, "");
}

export function prStatus(pr: PullRequest): "merged" | "open" | "closed" {
  if (pr.pull_request?.merged_at) return "merged";
  return pr.state;
}
