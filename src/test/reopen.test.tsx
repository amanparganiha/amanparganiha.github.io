import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import { canRetry, clearRetry, reopen } from "@/lib/reopen";

vi.mock("@/lib/reopen", async (original) => ({
  ...(await original<typeof import("@/lib/reopen")>()),
  reopen: vi.fn(() => new Promise(() => {})), // jsdom can't reload a page
}));
// The files of these two are gone, as they are after an update of the site.
vi.mock("@/pages/Projects", () => Promise.reject(new Error("gone")));
vi.mock("@/components/CommandPalette", () => Promise.reject(new Error("gone")));

describe("a page whose code can't be loaded", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.mocked(reopen).mockClear();
    clearRetry();
  });

  it("keeps the current page on screen and reopens the site at the new address", async () => {
    window.scrollTo = vi.fn();
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>,
    );
    const heading = screen.getByRole("heading", { level: 1 });
    fireEvent.click(screen.getAllByRole("link", { name: "Projects" })[0]);
    await waitFor(() => expect(reopen).toHaveBeenCalledOnce(), { timeout: 4000 });
    expect(heading).toBeInTheDocument();
  });

  it("doesn't empty the page when it's the search that fails", async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(reopen).toHaveBeenCalledOnce(), { timeout: 4000 });
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("gets one more try, then none until it has loaded", () => {
    expect(canRetry("/projects")).toBe(true);
    expect(canRetry("/projects")).toBe(false);
    expect(canRetry("/resume")).toBe(true);
    clearRetry();
    expect(canRetry("/resume")).toBe(true);
  });

  it("gets no second try when the browser blocks storage", () => {
    vi.spyOn(window, "sessionStorage", "get").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    expect(canRetry("/projects")).toBe(false);
  });
});
