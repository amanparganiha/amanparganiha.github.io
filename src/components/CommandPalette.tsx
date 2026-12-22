import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import * as Dialog from "@radix-ui/react-dialog";
import { Search } from "lucide-react";
import { githubUsername, personalInfo, projects } from "@/data/portfolio";
import { getAllPosts } from "@/lib/posts";

const pages = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "Resume", path: "/resume" },
  { label: "Open source", path: "/open-source" },
  { label: "Blog", path: "/blogs" },
  { label: "Contact", path: "/contact" },
];

/** Every word must appear as typed; hits in the title rank above hits in tags.
    (cmdk's default is fuzzy, so "yolo" would match almost every project.) */
const match = (value: string, search: string, keywords: string[] = []) => {
  const title = value.toLowerCase();
  const all = `${title} ${keywords.join(" ").toLowerCase()}`;
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.every((w) => all.includes(w))) return 0;
  return words.every((w) => title.includes(w)) ? 1 : 0.5;
};

const Group = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <Command.Group
    heading={heading}
    className="px-2 py-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:text-ink-2"
  >
    {children}
  </Command.Group>
);

const Item = ({ label, note, keywords, onSelect }: { label: string; note?: string; keywords?: string[]; onSelect: () => void }) => (
  <Command.Item
    value={label}
    keywords={keywords}
    onSelect={onSelect}
    className="flex min-h-[2.75rem] cursor-pointer items-center justify-between gap-4 rounded-control px-3 py-2 font-medium data-[selected=true]:bg-ink data-[selected=true]:text-ground"
  >
    <span>{label}</span>
    {note && <span className="shrink-0 text-sm font-normal">{note}</span>}
  </Command.Item>
);

const CommandPalette = ({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) => {
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  /** Close first so the dialog doesn't linger over the next page. */
  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[8vh] z-50 w-[min(42rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-panel bg-surface text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] outline-none"
        >
          <Dialog.Title className="sr-only">Search the site</Dialog.Title>
          <Command loop filter={match}>
            <div className="flex items-center gap-3 border-b px-5">
              <Search size={18} className="shrink-0" aria-hidden="true" />
              <Command.Input
                placeholder="Search projects, posts and pages"
                className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-ink-2"
              />
              <Dialog.Close className="rounded-full bg-sunk px-3 py-1 text-sm font-semibold hover:bg-ink hover:text-ground">
                Close
              </Dialog.Close>
            </div>
            <Command.List className="max-h-[min(28rem,65vh)] overflow-y-auto overscroll-contain">
              <Command.Empty className="px-5 py-8">Nothing matches. Try a project name or a tool.</Command.Empty>

              <Group heading="Pages">
                {pages.map((p) => (
                  <Item key={p.path} label={p.label} onSelect={run(() => navigate(p.path))} />
                ))}
              </Group>

              {/* Projects open their demo or case study when they have one. The
                  case studies aren't imported here, so their text loads later. */}
              <Group heading="Projects">
                {projects.map((p) => {
                  const inAppDemo = p.demo?.startsWith("/") ? p.demo : undefined;
                  return (
                    <Item
                      key={p.id}
                      label={p.title}
                      note={inAppDemo ? "Live demo" : p.caseStudy ? "Case study" : undefined}
                      keywords={[...p.categories, ...p.techStack]}
                      onSelect={run(() => navigate(inAppDemo ?? p.caseStudy ?? `/projects?p=${p.id}`))}
                    />
                  );
                })}
              </Group>

              <Group heading="Posts">
                {getAllPosts().map((post) => (
                  <Item
                    key={post.slug}
                    label={post.title}
                    keywords={post.tags}
                    onSelect={run(() => navigate(`/blogs/${post.slug}`))}
                  />
                ))}
              </Group>

              <Group heading="Actions">
                <Item
                  label={dark ? "Turn the lights on" : "Turn the lights off"}
                  keywords={["theme", "dark mode", "light mode"]}
                  onSelect={run(() => setTheme(dark ? "light" : "dark"))}
                />
                <Item
                  label="Open the resume PDF"
                  onSelect={run(() => window.open("/resume.pdf", "_blank", "noopener"))}
                />
                <Item
                  label="Open my GitHub profile"
                  onSelect={run(() => window.open(`https://github.com/${githubUsername}`, "_blank", "noopener"))}
                />
                <Item
                  label="Email me"
                  onSelect={run(() => {
                    window.location.href = `mailto:${personalInfo.email}`;
                  })}
                />
              </Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CommandPalette;
