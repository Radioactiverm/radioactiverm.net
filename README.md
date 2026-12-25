---
title: "radioactiverm.net"
date: 2026-10-25
updated: 2026-12-25
status: active
tags:
  - project
  - portfolio
  - homelab
  - web
---

# radioactiverm.net

Personal portfolio and homelab hub built with Google's Material Design 3 Expressive system in an interactive bento-grid layout.

## Tech Stack
- HTML5 & Vanilla CSS (Material 3 Expressive tokens & springs)
- Vanilla JavaScript & Vite
- Music Metadata parser
- Lanyard & GitHub APIs

## Getting Started
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Where things live
- `src/data/projects.js`: featured projects. Only list projects with a public link.
- `src/data/homelab.js`: homelab map. The file is public, so leave out addresses, ports and admin hostnames.
- `src/data/stack.js`: tech stack
- `src/data/i18n.js`: English and Czech texts

Projects and the homelab map are written into `index.html` at build time, so there is only one copy to edit.
