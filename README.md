# Little Big Things — littlebigthings.co

The marketing site for Little Big Things. Astro, deployed to Cloudflare.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build
pnpm deploy
```

Pages: the homepage, a press kit at `/press`, case studies at `/work/<slug>`, and a 404.
Case study copy lives in `src/data/case-studies.ts`. A case study marked as a draft shows up
in `pnpm dev` and on Cloudflare's branch previews (public links); production builds from `main`
leave it out until the client signs off.

See [AGENTS.md](AGENTS.md) for where things live, how case studies are published, and the
brand rules.
