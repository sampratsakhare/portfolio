# Samprat Sakhare — Portfolio

**Live site: [samprat.io](https://samprat.io)**

Single-page portfolio built with **Next.js (App Router) + Tailwind CSS v4 + Framer Motion + GSAP (ScrollTrigger) + Lenis**, exported as a static site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Edit content

Almost everything lives in **`lib/content.ts`**: bio, stats, services, projects, process, experience, tools, FAQ, links.
The résumé PDF is `public/Samprat_Sakhare_Resume.pdf` (replace the file and keep the name).

### Adding a project

Append an object to `projects` in `lib/content.ts` (copy an existing one). Fill in `type`, `subtitle`, `blurb`,
`heroMetric` and `cardTags` for the card, and `summary`, `highlights`, `metrics`, `tags` and `links` for the
"Read case study" panel. The new card automatically joins the sticky stack, and its numbering and dark/cream
color update on their own. For a real screenshot, drop it in `public/projects/` and set `image: "/projects/name.png"`
(add `imageFocus: "85% center"` to choose which part stays visible when the card crops it).

### Placeholders still to fill

Search the code for `PLACEHOLDER` / `placeholder: true`. They render with a dashed orange tag on the site.

| Where | What to add |
| --- | --- |
| `lib/content.ts` → F1 project `links` | Deployed Streamlit demo URL (then remove `placeholder: true`) |
| `lib/content.ts` → `faq[0]` | Your US work-authorization status |
| `lib/content.ts` → `faq[1]` | Confirm start date / availability |
| `lib/content.ts` → F1 and Retail `image` | Real screenshots (currently illustrated placeholders; Crop Expert already has one) |

## Deploy

The site deploys automatically on every push to `main`:

| Host | URL |
| --- | --- |
| Vercel (production) | https://samprat.io (redirects to https://www.samprat.io) |
| GitHub Pages (mirror) | https://sampratsakhare.github.io/portfolio/ |

**Vercel:** the project `portfolio` is connected to this repo and serves the custom domain `samprat.io`
(DNS on Vercel nameservers). Pushes to `main` deploy to production, and other branches get preview URLs.
The canonical URL used for SEO and link previews is `site.url` in `lib/content.ts` (`https://www.samprat.io`);
set `NEXT_PUBLIC_SITE_URL` to override it.

**GitHub Pages:** push to `main`, then go to repo Settings → Pages → Source: **GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` sets the base path automatically, so it works for both
`sampratsakhare.github.io` (root) and `sampratsakhare.github.io/<repo>` (project site).

## Motion & accessibility

- Selected work: sticky stacking cards (desktop ≥1001px). As each next card slides over, the previous one scales to 0.93 and dims, scrubbed by ScrollTrigger. Below that width it becomes a plain list.
- Site-wide custom cursor (mouse/trackpad only): the crystal arrow (`public/cursor/arrow.webp`, tip = click point) tilts and glows over links; an amber "View case" bubble trails it over project images. Add `data-cursor="Label"` to any element to show a bubble with that label.
- Background (`components/DataNetwork.tsx`): a faint whole-page data graph on a fixed canvas. Nodes link to the cursor in crystal blue, amber packets hop along links, and it parallaxes slightly on scroll. Tune `LINK`, `MOUSE_R` and the node count at the top of the file. With reduced motion it draws one static frame.
- Hero: the name rises letter by letter (50ms stagger) and the portrait slides up from the bottom edge, with a breathing glow and `<h1>` tags fading in. The portrait eases toward the cursor (±10px plus a slight 3D turn). The portrait is `public/hero/samprat.webp`, a background-removed cut-out; replace the file to update it.
- Scroll reveals (Framer Motion), process rail scrubbed by ScrollTrigger, Lenis smooth scrolling.
- `prefers-reduced-motion: reduce` disables Lenis, GSAP timelines, Framer transforms, the marquee, and counters, so content shows instantly.
- Skip link, landmark regions, keyboard-operable menu (focus trap and Esc) and FAQ (`aria-expanded`/`aria-controls`), visible focus rings.
