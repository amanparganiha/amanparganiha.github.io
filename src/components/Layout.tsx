import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { reopen } from "@/lib/reopen";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Search pulls in cmdk and the dialog code, so it loads on first use.
const CommandPalette = lazy(() => import("./CommandPalette").catch(reopen));

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string }) => void };
  }
}

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname, hash } = useLocation();
  const firstLoad = useRef(true);
  const mainRef = useRef<HTMLElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoaded, setSearchLoaded] = useState(false);

  const openSearch = useCallback(() => {
    setSearchLoaded(true);
    setSearchOpen(true);
  }, []);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    // Tell screen readers and keyboards that the page changed.
    mainRef.current?.focus({ preventScroll: true });
    // GoatCounter counts the first load itself; later routes are counted here.
    // No-op when the script isn't loaded (see index.html).
    window.goatcounter?.count?.({ path: pathname });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hash changes scroll natively
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setSearchLoaded(true);
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-semibold text-ground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar onSearch={openSearch} />
      {searchLoaded && (
        <Suspense fallback={null}>
          <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
        </Suspense>
      )}
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
