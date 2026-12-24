import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { canRetry, clearRetry, reopen } from "@/lib/reopen";
import { preloadPage } from "@/routes";
import "./index.css";

// Legacy HashRouter URLs (/#/blogs/x) shared before the BrowserRouter
// migration still resolve: rewrite them to path URLs before React mounts.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", window.location.hash.slice(1) + window.location.search);
}

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <App />
  </BrowserRouter>
);

// scripts/prerender.mjs stamps each page with the path it rendered. Hydrate
// only that exact page: a query string (?label=, ?p=), a rewritten hash URL or
// the 404 page can need different markup, so those render from scratch.
const here = window.location.pathname.replace(/(.)\/$/, "$1");
preloadPage(here).then(
  () => {
    clearRetry();
    if (root.dataset.path === here && !window.location.search) hydrateRoot(root, app);
    else createRoot(root).render(app);
  },
  (error) => {
    if (canRetry(here)) return reopen();
    // Failed twice: leave the finished HTML as it is. It reads fine and its
    // links work. Its buttons need the code, so pressing one tries again.
    root.addEventListener("click", (event) => {
      if (!(event.target as Element).closest("button")) return;
      event.preventDefault(); // or the contact form would send itself to this page
      reopen();
    });
    throw error;
  },
);
