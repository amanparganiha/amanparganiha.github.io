# amanparganiha.github.io

Personal portfolio of **Aman Parganiha** — AI & Software Engineer.
Live at **[amanparganiha.github.io](https://amanparganiha.github.io)**.

## Stack

- **Vite 5 + React 18 + TypeScript**, styled with **Tailwind CSS**; one typeface, Figtree, served from this site
- **react-router-dom**, with every page written to its own HTML file at build time, so deep links, search engines and link previews get the real page
- **TanStack Query** for live GitHub data
- **MediaPipe** hand tracking powering the in-browser [Air Canvas demo](https://amanparganiha.github.io/projects/air-canvas)

## Development

```sh
npm install
npm run dev        # local dev server
npm run build      # feeds, bundle, then one HTML file and one preview image per page
npm run preview    # serve the production build locally
npm run test       # vitest
npm run lint       # eslint
npm run gen:feed   # regenerate public/sitemap.xml + public/rss.xml
npx tsc -p tsconfig.app.json --noEmit   # typecheck (vite build does not)
```

## Content

Nearly all site copy lives in **`src/data/portfolio.ts`** (bio, experience,
education, skills, achievements, certifications, projects with their filter
labels, open-source highlights).

Blog posts are markdown files in **`src/content/posts/`** — drop in a new `.md`
file with frontmatter and it is published automatically on the next push. See
[`src/content/posts/README.md`](src/content/posts/README.md) for the format.

Case studies are markdown files in **`src/content/work/`**. A picture is written
with its size, `/work/<slug>/shot.webp#1600x1000`, with an 800 px wide
`shot-800.webp` next to it. Diagrams and charts are drawn in
**`src/components/figures/`** and used the same way, as `/figures/<name>`.

The home page shows the projects listed in `featuredProjects`. Its photo is
**`public/portrait.webp`** (Aman, cut out) over **`public/wall.webp`** (the wall
behind him).

Colours, type and spacing live in **`src/index.css`** and
**`tailwind.config.ts`**. A new page goes in **`src/routes.ts`**, plus the list in
**`src/entry-server.tsx`** so the build writes its HTML.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow
(`.github/workflows/deploy.yml`), which builds the site and deploys it to
GitHub Pages. The `prebuild` step regenerates the sitemap and RSS feed from the
blog posts.
