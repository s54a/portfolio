# s54a.in

Sooraj Gupta's portfolio and blog. Every page is static HTML, hosted on Cloudflare.

Stack: Vite 8 (Vite+), React 19 with React Compiler, React Router 8 with prerendering, Tailwind 4, shadcn `base-nova`, Bun.

## Commands

| Command                | What it does                                                         |
| ---------------------- | -------------------------------------------------------------------- |
| `bun run dev`          | Local site on http://localhost:3000, including drafts and the writer |
| `bun run build`        | Typecheck and build everything to `build/client`                     |
| `bun run preview`      | Serve the built site the way Cloudflare will                         |
| `bun run build && wrp` | Publish (`wrp` = `wrangler deploy --profile personal`)               |

## Edit the site

Bio, work, projects, links, photo, resume and the analytics token are all in `src/lib/site.ts`.

- **Photo:** put the file in `public/` and set `photo: "/your-file.webp"`.
- **Resume:** put the file in `public/` and set `resume: "/resume.pdf"`.
- **Analytics:** paste the site token from Cloudflare → Web Analytics into `analyticsToken`.

## Write a post

1. Run `bun run dev` and open http://localhost:3000/write.
2. Write. It autosaves to `content/blog/<slug>.md`. Paste or drop images and they go to `public/blog/`.
3. Untick **Draft**, then run `bun run build && wrp`.

The writer only exists on the local dev server. It is never deployed. You can also edit the `.md` files by hand:

```md
---
title: My post
description: One line for lists and social previews
date: 2026-11-07
tags: [cloudflare]
draft: false
---
```

Posts support GitHub-flavoured Markdown: tables, task lists, footnotes, code highlighting and callouts (`> [!NOTE]`). `content/blog/writing-guide.md` is a draft showing all of it.
