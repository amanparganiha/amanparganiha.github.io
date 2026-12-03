import { useQuery } from "@tanstack/react-query";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { fetchRecentRepos, type Repo } from "@/lib/github";
import { projects } from "@/data/portfolio";
import { Skeleton } from "@/components/ui/skeleton";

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
  const { data: repos, isLoading, isError } = useQuery({
    queryKey: ["recent-repos"],
    queryFn: () => fetchRecentRepos(30),
  });

  const data = repos
    ?.map((repo) => ({ ...repo, description: describe(repo) }))
    .filter((repo) => repo.description !== null)
    .slice(0, SHOWN);

  if (isError) {
    return (
      <p className="text-sm text-muted-foreground">
        Couldn't load recent activity from GitHub right now.
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {isLoading
        ? Array.from({ length: SHOWN }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))
        : data?.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-lg border border-border/50 bg-card hover:border-primary/30 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-medium text-sm truncate">{repo.name}</span>
                <ExternalLink size={14} className="text-muted-foreground shrink-0" />
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
                {repo.description}
              </p>
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star size={12} /> {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={12} /> {repo.forks_count}
                </span>
              </div>
            </a>
          ))}
    </div>
  );
};

export default RecentRepos;
