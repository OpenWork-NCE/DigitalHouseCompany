# Digital House Company

Corporate website of [Digital House Company](https://dhcompany.pro), an independent AI transformation firm rooted in Europe and Africa: advisory, build, operations, training and products.

The site is bilingual. English is served without a prefix, French under `/fr`, with localized URLs (`/expertise` and `/fr/expertises`, for instance).

## Stack

- Next.js 16 (App Router, Server Components, Metadata API, `next/og`) and React 19
- TypeScript in strict mode
- Tailwind CSS 4, with design tokens in `src/app/globals.css`
- next-intl for routing, localized pathnames and messages
- GSAP (ScrollTrigger, SplitText, DrawSVG, Flip) and Lenis for motion
- Base UI and shadcn/ui primitives, lucide-react icons
- react-hook-form and Zod for the contact form, Resend and React Email for its emails, Cloudflare Turnstile against bots
- next-themes for the light and dark themes, nuqs for filters kept in the URL
- Sentry for error monitoring, Vercel Web Analytics and Speed Insights (with consent)
- Playwright and axe-core for end-to-end and accessibility tests

## Getting started

Requirements: Node.js 22.12 or later, pnpm 11.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The site runs on http://localhost:3000.

Scripts:

- `pnpm dev`: development server
- `pnpm build`, then `pnpm start`: production build and server (the build first checks every brand asset)
- `pnpm lint`, `pnpm typecheck`, `pnpm format`
- `pnpm test:e2e`: Playwright tests (see [Tests](#tests))
- `pnpm email`: preview the email templates

## Environment variables

Every variable is validated in `src/lib/env.ts`.

- `NEXT_PUBLIC_SITE_URL`: public URL, `https://dhcompany.pro` in production (canonical links, sitemap, Open Graph)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: Cloudflare dashboard, Turnstile. Without them, the form refuses to send in production.
- `RESEND_API_KEY`: resend.com, API keys
- `CONTACT_FROM_EMAIL`: sender of both contact emails, on a domain verified in Resend
- `CONTACT_TO_EMAIL`: inbox for requests (default `hello@dhcompany.pro`)
- `NEXT_PUBLIC_BREVO_MEETINGS_URL`: Brevo Meetings booking page. Optional: without it, the calendar tab points to the form.
- `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`: Sentry project settings. An empty DSN disables reporting.

## Project structure

- `src/app/[locale]/`: routes, one folder per page; `layout.tsx` holds the document shell
- `src/app/og/`: generated Open Graph images
- `src/components/`: components by area (`home`, `expertise`, `product`, `industry`, `work`, `insights`, `about`, `layout`, `chrome`, `consent`, `motion`, `page`, `ui`)
- `src/content/`: every text, in `en/` and `fr/`, typed by `types.ts`; language-independent data in `registry.ts`
- `messages/{en,fr}.json`: interface labels (buttons, navigation, form)
- `src/i18n/`: routing, localized pathnames and slugs
- `src/lib/`: brand assets registry, motion helpers, consent, SEO, security, email
- `src/features/contact/`: contact form, server action, calendar
- `src/config/`: site settings, legal registry, redirects
- `public/`: brand assets, documented in [public/README.md](public/README.md)
- `e2e/`: Playwright tests
- `scripts/check-assets.ts`: checks that every registered asset exists, at the right size

## Content

French typography: a no-break space (U+00A0) before `:`, a narrow no-break space (U+202F) before `;`, `?`, `!` and `%`, and curly apostrophes.

### Change a text

Find it in `src/content/{en,fr}/` (page content) or `messages/{en,fr}.json` (interface labels) and edit both languages. `pnpm typecheck` flags any missing key.

Search titles and descriptions that differ from the page's own text live in `src/content/{en,fr}/seo.ts` (titles up to 60 characters, descriptions between 110 and 160).

### Add an article

1. Add its English slug to `articleSlugs` and a pathname entry `"/insights/{slug}": { en: "/insights/{slug}", fr: "/ressources/{french-slug}" }` in `src/i18n/routing.ts`.
2. Add an entry to `articleEntries` in `src/content/registry.ts`: category, ISO date, cover key from `articles` in `src/lib/brand/assets.ts`.
3. Add the title, lead and blocks (`p`, `h2`, `list`, `quote`) under `articles` in `src/content/en/insights.ts` and `src/content/fr/insights.ts`.
4. If the title exceeds 60 characters or the lead falls outside 110 to 160, add an entry in `seo.ts`.

The sitemap, Open Graph card, structured data and home page section pick it up automatically.

### Add a case study

1. Put the original image in `public/work/{slug}/original.{ext}` and create WebP copies at 960 and 1600 px and at the original width, never wider (`{width}.webp`).
2. Register it in `workCovers` (`src/lib/brand/assets.ts`) with its real dimensions; `pnpm check:assets` verifies files and widths.
3. Add the slug to `workSlugs` (`src/i18n/routing.ts`), then an entry in `workProjects` (`src/content/registry.ts`): industry, practices, optional product, and a cover framing that never crops a client's text or logo (`cover` with an `object-position`, or `contain` with a `backdrop` sampled from the image's edges).
4. Add the texts under `projects` in `src/content/{en,fr}/work.ts`.

The case appears on `/work` (its industry becomes a filter), on its industry page and in the sitemap. Add a redirect in `src/config/redirects.ts` if it existed on the former site.

### Complete a team member

In `team` (`src/content/registry.ts`), set `placeholder: false` and add `linkedin` if any and `photo` (an image in `public/`, given as `{ src, width, height }`). Add the name and role under `team.members.{id}` in `src/content/{en,fr}/company.ts`.

### Legal registry

`src/config/legal.ts` holds the company's legal details. `legalForm` and `publicationManager` are empty: until they are filled, the build prints a warning and those lines stay hidden on the legal notice. The legal texts in `src/content/{en,fr}/legal.ts` must be reviewed by a lawyer before going live.

## Design system

- Tokens (colours, surfaces, spacing, radii, elevation) are CSS variables in `src/app/globals.css`, redefined for the dark theme and for inverse surfaces. Brand values come from `public/brand/tokens.json`.
- Sections use `Section` (`src/components/layout/primitives.tsx`): tone, spacing, and `navLabel`, which lists the section in the page navigation.
- Three elevation levels (`elev-0`, `elev-1`, `elev-2`) and `elev-hover` for interactive cards; in the dark theme, a border and an inner top rim replace the cast shadow.
- Contrast meets WCAG AA in both themes; focus is always visible.

## Motion

- One clock: Lenis is driven by the GSAP ticker. Every scroll effect uses GSAP (`useGSAP` with a scope), every pinned chapter `ScrollTrigger.pin`; interface states use CSS transitions.
- Only `transform`, `opacity`, `clip-path`, `filter` and CSS variables are animated.
- Reduced motion lands every chapter on its final state, with no pin, no sticky column and no scrub.
- Hero entrances play under the page transition curtain; a direct load paints them at once, for the largest contentful paint.
- The home page is one pinned scene: three stills in turn, the key figures in the copy's place, a dive into the matter, then the method.

## Privacy and cookies

- A consent banner (`src/components/consent/`) asks before anything optional runs; refusing is as easy as accepting, and the page stays usable.
- Categories: essential (always on), audience measurement (Vercel Web Analytics and Speed Insights) and external content (the Brevo calendar), both off by default.
- The choice is kept in the first-party `dhc-consent` cookie for six months, with its date; "Cookie settings" in the footer reopens it at any time. A Global Privacy Control signal keeps everything optional off.

## Tests

`pnpm test:e2e` starts `pnpm dev` on port 3000, or reuses a running server. Set `PLAYWRIGHT_BASE_URL` to test another one, such as a production build:

```bash
pnpm build && pnpm start --port 3001
PLAYWRIGHT_BASE_URL=http://localhost:3001 pnpm test:e2e
```

Every spec starts with a consent choice on record, so the banner does not cover the page; `e2e/consent.spec.ts` starts from a first visit. The contact form's delivery tests rely on a simulation cookie honoured in development only.

## Deployment on Vercel

1. Import the repository in Vercel and set every environment variable for Production (and Preview if needed).
2. Domains: add `dhcompany.pro` (primary) and `www.dhcompany.pro`, then `digitalhousecompany.com` and `www.digitalhousecompany.com`. `next.config.ts` redirects the historical domain to `https://dhcompany.pro`, path kept, then the legacy French URLs to their new home.
3. Resend: add `dhcompany.pro` under Domains, publish the DNS records it lists (SPF, DKIM), then use a sender on that domain in `CONTACT_FROM_EMAIL`.
4. Turnstile: add both domains to the site's allowed hostnames.
5. Enable Web Analytics and Speed Insights in the Vercel dashboard; their scripts load only with the visitor's consent.

Security headers (HSTS, `nosniff`, Referrer-Policy, Permissions-Policy, X-Frame-Options) are set in `next.config.ts`; `src/proxy.ts` sets a per-request nonce Content-Security-Policy (`src/lib/security/csp.ts`). Adding a third-party service means adding its origins there.

## License

[Apache License 2.0](LICENSE).
