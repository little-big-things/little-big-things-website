# Little Big Things — littlebigthings.co

Marketing site for Little Big Things, Tim & Christina Frazer's data and engineering
consultancy: a homepage, a press page, case study pages and a 404, built as static files and served
by Cloudflare. There is no CMS: content is hand-written in the `.astro` files, apart from the case
studies, whose copy lives in `src/data/case-studies.ts`.

## Commands

```bash
pnpm dev         # local dev server at http://localhost:4321
pnpm build       # production build into dist/
pnpm typecheck   # astro check
pnpm deploy      # build and deploy with wrangler
```

Use Node.js 22.23.4+ (required by Astro 7) and pnpm 11.

## Where things live

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | The homepage: nav, hero, work, about, contact, footer |
| `src/pages/press.astro` | Press kit |
| `src/pages/work/[slug].astro` | One case study page per entry in `case-studies.ts` |
| `src/pages/404.astro` | Not-found page |
| `src/data/case-studies.ts` | Case study copy, facts and figures, image placeholders, and each one's open review questions (`checks`) |
| `src/data/case-logos.ts` | Client logos for the case studies, shared by the homepage cards and the case pages |
| `src/components/` | `Logo` (horizontal, stacked or mark-only), `SiteNav` (shared header and phone menu), `SiteFooter` (shared footer), `CaseQuote` (case study testimonial) |
| `src/layouts/MarketingLayout.astro` | `<head>`: title, description, Open Graph and X tags, fonts, icons |
| `src/styles/lbt-colors.css` | Brand tokens (Mountain, Paper, Ink), Söhne `@font-face`, type scale |
| `src/styles/lbt-page.css` | Page styles (paper theme only) |
| `src/assets/brand/` | The logo SVGs (mark, horizontal and stacked), exported from the Figma brand file. Regenerate the favicons, the press SVGs, the share image (`og/`) and the social kit (`tools/social/`) when they change |
| `src/assets/` | Photos. Astro converts them to AVIF and WebP at build time; use `<Picture>` |
| `public/` | Fonts, icons, the share image (`og-image-5.png`), `_headers` (security headers and CSP), `robots.txt`, `sitemap.xml` |
| `design-handoff/` | Read-only design reference. It still holds components and themes the live site doesn't use yet; port from it rather than editing it |

## Case studies

- `draft: true` pages build only in local `pnpm dev`. Production and public branch previews skip full draft pages. Branch previews show generic review cards; local dev shows full draft cards and pages. Production renders signed-off case studies only. Set `draft: false` only once the client has signed off, then add the page to `public/sitemap.xml`.
- `anonymous: true` publishes without the client's name or logo: the page, card, URL and share text use `anonName`, and mentions in the copy read "the client".
- The repo is public, so anything committed is published, drafts included. For an anonymous case study, write the source anonymously too: the slug, `client`, the copy, `checks` and commit messages carry no real name, and `case-logos.ts` has no entry for it.

## Brand rules

- Three colors only: Mountain `#13269F`, Paper `#FFFAF8`, Ink `#0E0E10`. Tint Ink with alpha for neutrals; don't add hues.
  One derived shade, pending Tim and Christina's OK: `--mountain-deep` (Mountain mixed 50/50 with Ink, ≈ `#101A58`), used only for the block under a lifted button or work card.
- Söhne for headings and UI; Lora for body text, both self-hosted in `public/fonts/`. No UI text in the serif.
- One exception, pending Tim and Christina's OK: the accent words "compound." (hero) and "ship." (contact heading) are set in Overused Grotesk (OFL, variable, subset to just their letters, `c d h i m n o p s u .`) so their weight can animate on hover. Söhne isn't variable. If either word changes, re-subset `public/fonts/overused-grotesk-accent-var.woff2` from the official variable font (`pyftsubset OverusedGrotesk-VF.ttf --text="compound.ship" --flavor=woff2 --layout-features='*' --no-hinting`) and, for "compound.", re-measure the `.ln2` indent (see the comment in `lbt-page.css`).
- Keep website photos under 200 KB.
- Copy is plain and specific. Avoid "leverage", "unlock", "game-changer".

Flag, rather than quietly make, any change that breaks these rules.
