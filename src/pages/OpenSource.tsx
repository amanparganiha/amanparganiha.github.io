import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, CircleSlash, GitMerge, GitPullRequest } from "lucide-react";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import Merged from "@/components/Merged";
import RecentRepos from "@/components/RecentRepos";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { githubUsername } from "@/data/portfolio";
import { fetchPullRequests, prStatus, repoFromUrl, type PullRequest } from "@/lib/github";
import { formatDate } from "@/lib/posts";

const icons = { merged: GitMerge, open: GitPullRequest, closed: CircleSlash };
const profile = `https://github.com/${githubUsername}`;

const PullRequestRow = ({ pr }: { pr: PullRequest }) => {
  const status = prStatus(pr);
  const Icon = icons[status];
  return (
    <li className="border-t">
      <a
        href={pr.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-4 lg:grid-cols-[16rem_minmax(0,1fr)_6rem]"
      >
        <span className="t-small col-start-1 truncate text-ink-2">{repoFromUrl(pr.repository_url)}</span>
        <span className="col-span-2 row-start-2 font-semibold lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <span className="row-title">{pr.title}</span>
          <span className="t-small block font-normal text-ink-2">
            #{pr.number}, {formatDate(pr.created_at)}
          </span>
        </span>
        <span className="t-small col-start-2 row-start-1 flex items-center gap-1.5 font-semibold capitalize lg:col-start-3">
          <Icon size={16} aria-hidden="true" /> {status}
        </span>
      </a>
    </li>
  );
};

const OpenSource = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["pull-requests"],
    queryFn: () => fetchPullRequests(30),
  });

  return (
    <>
      <Seo
        title="Open source"
        description="Pull requests by Aman Parganiha, including merged work in matplotlib and JupyterLab."
        path="/open-source"
      />
      <div className="wrap pb-24 pt-12 lg:pt-20">
        <h1 className="t-page">Open source</h1>
        <p className="t-lede mt-6 max-w-[48ch]">
          Merged work in tools I use every day, and a live feed of everything else from GitHub.
        </p>
        <div className="mt-12">
          <Merged />
        </div>

        <section className="mt-20 lg:mt-28">
          <h2 className="t-section mb-8">The last year on GitHub</h2>
          <div className="panel p-5 sm:p-7">
            <ContributionHeatmap />
          </div>
        </section>

        <section className="mt-20 lg:mt-28">
          <h2 className="t-section mb-8">Recently pushed</h2>
          <RecentRepos />
        </section>

        <section className="mt-20 lg:mt-28">
          <h2 className="t-section mb-8">All pull requests</h2>
          {isError ? (
            <p>
              GitHub didn't return the list just now. You can see it on{" "}
              <a href={`${profile}?tab=overview`} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                my profile
              </a>
              .
            </p>
          ) : isLoading || !data ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : (
            <ul className="border-b">
              {[...data]
                .sort((a, b) => b.created_at.localeCompare(a.created_at))
                .map((pr) => (
                <PullRequestRow key={pr.id} pr={pr} />
              ))}
            </ul>
          )}
          <Button asChild variant="quiet" className="mt-8">
            <a href={profile} target="_blank" rel="noopener noreferrer">
              GitHub profile <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Button>
        </section>
      </div>
    </>
  );
};

export default OpenSource;
