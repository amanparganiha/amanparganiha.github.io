import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { personalInfo } from "@/data/portfolio";

const navItems = [
  { label: "Projects", path: "/projects" },
  { label: "Resume", path: "/resume" },
  { label: "Open source", path: "/open-source" },
  { label: "Blog", path: "/blogs" },
  { label: "Contact", path: "/contact" },
];

const Navbar = ({ onSearch }: { onSearch: () => void }) => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On the home page the header lies on the portrait until that scrolls away.
  useEffect(() => {
    if (pathname !== "/") return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const onWall = pathname === "/" && !scrolled;

  // Case studies live under /work but belong to Projects.
  const isActive = (path: string) =>
    pathname === path ||
    pathname.startsWith(`${path}/`) ||
    (path === "/projects" && pathname.startsWith("/work/"));

  return (
    <header className={cn("no-print sticky top-0 z-40 text-ink", onWall ? "dark" : "bg-ground")}>
      <nav aria-label="Main" className="wrap flex h-[var(--header)] items-center justify-between gap-3">
        <Link to="/" className="whitespace-nowrap text-[clamp(1.0625rem,5.6vw,1.25rem)] font-bold leading-none tracking-[-0.03em]" aria-current={pathname === "/" ? "page" : undefined}>
          {personalInfo.name}
        </Link>

        <div className="-mr-3 hidden items-center gap-1 lg:flex">
          <ul className="flex items-center">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2.5 font-medium transition-colors",
                    isActive(item.path) ? "bg-ink text-ground" : "hover:bg-ink/10",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onSearch}
            className="ml-1 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/10"
            aria-label="Search the site"
            title="Search (Ctrl K)"
          >
            <Search size={19} />
          </button>
          <ThemeToggle />
        </div>

        <div className="-mr-3 flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={onSearch}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10"
            aria-label="Search the site"
          >
            <Search size={20} />
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-0 top-full pb-6 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.45)] lg:hidden",
            onWall ? "wall [--line:0_0%_46%]" : "border-b bg-ground",
          )}
        >
          <ul className="wrap">
            {navItems.map((item) => (
              <li key={item.path} className="border-t">
                <Link
                  to={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className="num flex min-h-[3.5rem] items-center justify-between text-[1.375rem]"
                >
                  {item.label}
                  {isActive(item.path) && <span className="h-2.5 w-2.5 rounded-full bg-ink" aria-hidden="true" />}
                </Link>
              </li>
            ))}
            <li className="border-t pt-3">
              <div className="-ml-3">
                <ThemeToggle label />
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
