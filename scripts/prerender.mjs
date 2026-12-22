// Runs after `vite build`: renders every route to its own HTML file and draws a
// link-preview image for each.
//
// GitHub Pages only serves files, so without this every deep link answers 404
// (404.html then boots the app). People see the page either way, but Google and
// the LinkedIn and WhatsApp link previews see an error. With it, each URL is a
// real page with its own title, description and image.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SSR = join(ROOT, "dist-ssr");

const { render, pages } = await import(pathToFileURL(join(SSR, "entry-server.js")).href);
const template = readFileSync(join(DIST, "index.html"), "utf-8");

function write(file, content) {
  const path = join(DIST, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

async function page(path) {
  const { html, head } = await render(path);
  if (!head.includes("<title") || !html.includes("<h1")) throw new Error(`prerender: ${path} came out empty`);
  return template
    .replace(/<!-- Placeholder for[\s\S]*?-->\s*<!--head-->[\s\S]*?<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${html}</div>`);
}

// ── Pages ───────────────────────────────────────────────────────────────────

for (const { path } of pages) {
  const html = await page(path);
  if (path === "/") {
    write("index.html", html);
    continue;
  }
  // Pages serves /work/livejepa from work/livejepa.html, and /work/livejepa/
  // from the folder's index.html. Both are written so neither form redirects.
  write(`${path.slice(1)}.html`, html);
  write(`${path.slice(1)}/index.html`, html);
}
// Unknown addresses get a real "not found" page. main.tsx re-renders it in
// place, since the path never matches.
write("404.html", (await page("/404")).replace('data-path="/404"', ""));

// ── Link previews, 1200 x 630 ───────────────────────────────────────────────

const font = (name) => readFileSync(join(ROOT, "scripts", "fonts", name));
const fonts = [
  { name: "Figtree", data: font("figtree-700.ttf"), weight: 700 },
  { name: "Figtree", data: font("figtree-500.ttf"), weight: 500 },
];
const portrait = `data:image/jpeg;base64,${readFileSync(join(ROOT, "scripts", "og-portrait.jpg")).toString("base64")}`;

const el = (style, children) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

/** Sized so the title stays clear of the portrait. */
const titleSize = (title) => (title.length <= 16 ? 104 : title.length <= 30 ? 76 : title.length <= 46 ? 62 : 52);

const preview = (title, kind) =>
  el(
    { width: 1200, height: 630, position: "relative", background: "#4d4c4b", color: "#fff", fontFamily: "Figtree" },
    [
      { type: "img", props: { src: portrait, width: 1200, height: 630, style: { position: "absolute", left: 0, top: 0 } } },
      el({ flexDirection: "column", justifyContent: "center", height: 630, width: 690, paddingLeft: 60, position: "relative" }, [
        el(
          {
            fontSize: titleSize(title),
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: "-0.045em",
            textWrap: "balance",
          },
          title,
        ),
        el({ marginTop: 28, fontSize: 28, fontWeight: 500 }, title === "Aman Parganiha" ? kind : `Aman Parganiha · ${kind}`),
      ]),
    ],
  );

for (const { path, title, kind } of pages) {
  const svg = await satori(preview(title, kind), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  write(`og/${path.slice(1).replace(/\//g, "-") || "home"}.png`, png);
}

rmSync(SSR, { recursive: true, force: true });
console.log(`prerender: wrote ${pages.length} pages, 404.html and ${pages.length} link previews.`);
process.exit(0);
