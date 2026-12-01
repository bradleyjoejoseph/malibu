# Malibu — Personal Learning Log & Blog

A fast, static personal website and learning-log blog by **Bradley Joe (Joseph)** (second-year MEng Computer Science with AI student at the University of York).

Built with **Astro** so every post is just a plain Markdown or MDX file with frontmatter, automatic syntax highlighting, dark mode, RSS, and sitemap generation. Posts can optionally embed a YouTube video to double as a vlog without hosting video files.

> The original **Malibu: transformer from scratch** goals and 6-phase PyTorch roadmap are preserved inside the site on the `/series/malibu/` page (`src/pages/series/malibu.astro`).

---

## Running Locally

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Then open `http://localhost:4321/` in your browser.

### Useful Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start local dev server with hot reload |
| `npm run check` | Run Astro and TypeScript type checks |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## How to Add a Post

Create a new `.md` (or `.mdx`) file inside `src/content/blog/`, for example `src/content/blog/attention-notes.md`:

```markdown
---
title: "Scaled dot-product attention notes"
date: 2026-12-05
tags: ["malibu", "transformers", "pytorch"]
summary: "Walking through Q, K, V shapes and causal masking."
videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
series: "malibu"
---

Write your post in standard Markdown here.
```

### Frontmatter Fields

Posts are automatically numbered in chronological order (`0001`, `0002`, ... from oldest to newest), or you can set an explicit `number` in frontmatter.

| Field | Required | Description |
| :--- | :--- | :--- |
| `title` | Yes | Post title |
| `date` | Yes | Publication date (`YYYY-MM-DD`) |
| `tags` | No | Array of tag strings (defaults to `[]`) |
| `summary` | Yes | Short description shown in post cards, RSS, and meta tags |
| `number` | No | Optional positive integer to override the auto-assigned `0001`, `0002` post number |
| `videoUrl` | No | Optional YouTube URL (`watch?v=`, `youtu.be/`, `shorts/`, or `embed/`) |
| `series` | No | Optional series identifier (e.g. `"malibu"`) |
| `draft` | No | Set `true` to exclude from builds and feeds (defaults to `false`) |

---

## Deployment

A GitHub Actions workflow is included at `.github/workflows/deploy.yml` for GitHub Pages (`https://bradleyjoejoseph.github.io/malibu/`). In GitHub Actions, `astro.config.mjs` automatically sets `base: '/malibu'`; locally it serves from `/`.
