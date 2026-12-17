# Muhammad Nasir — Remodified Portfolio (v2)

A completely redesigned **Obsidian & Emerald Bento** personal portfolio with a floating pill navbar, live terminal profile card, scrolling tech marquee, interactive project architecture modal, modular SCSS, and Docker deployment.

## What Changed in v2

- **New Visual Identity:** Deep obsidian dark mode + crisp light mode with emerald/teal/amber accents, `Syne` display typography, cursor spotlight glow, and top reading progress bar.
- **Floating Pill Navigation:** Centered glassmorphic floating header with ScrollSpy and mobile drawer menu.
- **Interactive Terminal Card & Tech Marquee:** Replaced static summary blocks with a terminal-styled `at_a_glance.yml` card and infinite tech ticker.
- **Interactive Project Architecture Modal:** Click **View Architecture ->** on any project card to inspect its system data flow diagram.
- **Modular SCSS + Multi-Stage Docker:** Clean 6-file SCSS architecture (`scss/`) compiled automatically during `docker build`.

## Run with Docker

```bash
docker build -t muhammad-nasir-portfolio .
docker run -d -p 8080:80 --name portfolio-v2 muhammad-nasir-portfolio
```

Visit `http://localhost:8080`.
