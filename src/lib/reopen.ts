/**
 * A page's code can fail to load: an update replaces the files while the site
 * is open, or the server has a bad moment. React then has nothing to draw and
 * empties the screen. Every page is also published as finished HTML (see
 * scripts/prerender.mjs), so opening its address again always shows it.
 */

/** Opens the current address again, keeping what's on screen until it arrives. */
export function reopen(): Promise<never> {
  window.location.reload();
  return new Promise(() => {});
}

const FAILED = "failed-page";

/** True the first time a page fails: it gets one more try, never a loop. */
export function canRetry(path: string) {
  try {
    if (sessionStorage.getItem(FAILED) === path) return false;
    sessionStorage.setItem(FAILED, path);
    return true;
  } catch {
    return false; // Storage is blocked, so a loop would go unnoticed.
  }
}

/** Called once a page has loaded, so that a later failure gets its own try. */
export function clearRetry() {
  try {
    sessionStorage.removeItem(FAILED);
  } catch {
    // Storage is blocked, so nothing was saved either.
  }
}
