import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { projects } from "@/data/portfolio";
import { fetchRecentRepos, type Repo } from "@/lib/github";
import { formatDate } from "@/lib/posts";

const SHOWN = 6;

// Project descriptions keyed by repo URL, for repos with no GitHub description.
const projectDescriptions = new Map(
  projects
    .filter((p) => p.github)
    .map((p) => [p.github!.toLowerCase().replace(/\/$/, ""), p.description]),
);

/** The repo's own description, else the matching project's; null hides the repo. */
const describe = (repo: Repo): string | null =>
  repo.description?.trim() || projectDescriptions.get(repo.html_url.toLowerCase()) || null;

const RecentRepos = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["recent-repos"],
    queryFn: () => fetchRecentRepos(30),
  });

  if (isError) return <p>GitHub didn't return the list just now. Reload the page to try again.</p>;

  const repos = data
    ?.map((repo) => ({ ...repo, description: describe(repo) }))
    .filter((repo) => repo.description !== null)
    .slice(0, SHOWN);

  return (
    <ul className="grid gap-x-12 border-b sm:grid-cols-2">
      {isLoading || !repos
        ? Array.from({ length: SHOWN }, (_, i) => (
            <li key={i} className="border-t py-4">
              <Skeleton className="h-20" />
            </li>
          ))
        : repos.map((repo) => (
            <li key={repo.id} className="border-t">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full py-6"
              >
                <span className="row-title block break-words text-lg font-semibold">{repo.name}</span>
                <span className="mt-1 line-clamp-2">{repo.description}</span>
                <span className="t-small mt-2 block text-ink-2">
                  {[repo.language, `pushed ${formatDate(repo.pushed_at)}`].filter(Boolean).join(", ")}
                </span>
              </a>
            </li>
          ))}
    </ul>
  );
};

export default RecentRepos;
