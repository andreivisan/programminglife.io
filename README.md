# programminglife

Personal website, blog, and resume for **Andrei Visan** (`programminglife.io`).

Built with Vite, React, TypeScript, and Tailwind CSS in a flat, gradient-free editorial neobrutalism style.

## Local development

```sh
npm ci
npm run dev
```

Build and preview:

```sh
npm run build
npm run preview
```

## Adding a blog post

Drop a `.md` file into `src/content/posts/<slug>.md` with YAML frontmatter:

```markdown
---
title: "Your Post Title"
date: "2026-12-15"
excerpt: "Optional short summary (auto-derived if omitted)."
tags:
  - engineering
draft: false
---

Your Markdown content here.
```

Posts are automatically discovered at build time, sorted newest-first, and served at `/blog/<slug>` with reading-time estimation, a generated table of contents, GitHub Flavored Markdown (tables, task lists, strikethrough), and syntax-highlighted code blocks with copy buttons. Set `draft: true` to hide a post.
