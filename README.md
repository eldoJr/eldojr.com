# eldojr.com

Personal portfolio of Eldo António Macuácua, built with [Astro](https://docs.astro.build).

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the static site into `./dist/` |
| `npm run preview` | Preview the built site locally |

## Project structure

```text
public/              Static files served as-is (favicon, robots.txt)
src/
  assets/            Fonts, project screenshots and portrait (optimised by Astro)
  components/        Page sections and UI pieces
  components/project Sections of the single project page
  data/              All site content: copy, projects, tools, testimonials
  layouts/           BaseLayout (head, header, footer)
  pages/             Routes: home and /projects/[slug]
  scripts/           Shared browser scripts (magnet, parallax, drag scroll)
  styles/            Design tokens and global styles
```

Most text lives in `src/data/`, so content changes rarely need a component edit.

## Deploying to Vercel

The site is fully static, so Vercel needs no adapter or `vercel.json`.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Astro. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy, then add `eldojr.com` under **Settings → Domains** and follow the DNS instructions.

Every push to the main branch redeploys; pull requests get preview URLs.
