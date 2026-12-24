import { createElement, lazy, useState, type ComponentType } from "react";
import { matchPath } from "react-router-dom";
import { reopen } from "@/lib/reopen";
import Index from "@/pages/Index";

type Load = () => Promise<{ default: ComponentType }>;

/**
 * A code-split page. Works like React.lazy, except that once preload() has
 * finished it renders straight away. React 18 can fail to hydrate a page that
 * suspends halfway through, so main.tsx preloads the page it is about to hydrate.
 */
function split(load: Load) {
  let loaded: ComponentType | undefined;
  const preload = () =>
    load().then((module) => {
      loaded = module.default;
      return module;
    });
  // For links clicked inside the site. By now the address is the new page's, so
  // if its code can't be loaded, reopening shows that page. Browsers keep the
  // scroll position when they reload, so go to the top first.
  const Lazy = lazy(() =>
    preload().catch(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      return reopen();
    }),
  );
  const Page = () => {
    // Held in state so a mounted page never swaps type (and remounts).
    const [Component] = useState<ComponentType>(() => loaded ?? Lazy);
    return createElement(Component);
  };
  return { Page, preload };
}

// Everything except the home page is split out, so the first paint only ships
// the home chunk. Air Canvas also defers its ~10 MB hand model until it starts.
export const routes: { path: string; Page: ComponentType; preload?: () => Promise<unknown> }[] = [
  { path: "/", Page: Index },
  { path: "/resume", ...split(() => import("@/pages/Resume")) },
  { path: "/projects", ...split(() => import("@/pages/Projects")) },
  { path: "/projects/air-canvas", ...split(() => import("@/pages/VisionLab")) },
  { path: "/work/:slug", ...split(() => import("@/pages/CaseStudy")) },
  { path: "/blogs", ...split(() => import("@/pages/Blogs")) },
  { path: "/blogs/:slug", ...split(() => import("@/pages/BlogPost")) },
  { path: "/open-source", ...split(() => import("@/pages/OpenSource")) },
  { path: "/contact", ...split(() => import("@/pages/Contact")) },
  { path: "*", ...split(() => import("@/pages/NotFound")) },
];

/** Loads the code of the page at `pathname`. */
export async function preloadPage(pathname: string) {
  await routes.find((r) => matchPath(r.path, pathname))?.preload?.();
}
