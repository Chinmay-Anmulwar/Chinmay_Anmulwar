# Chinmay Anmulwar — Engineering Portfolio

A local-first, responsive portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, Motion, and Lucide React.

## Run locally

Use Node.js 20.9+ (Node 24 was used during implementation).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables or external services are required for local development. If port 3000 is occupied, Next.js prints the selected port.

```sh
npm run lint
npm run typecheck
npm run build
```

Lint is an explicit check, separate from the production build. The lockfile records the tested dependency versions. Fonts are installed locally through Fontsource; page rendering does not require Google Fonts or a remote image provider.

## GitHub Pages deployment

The project exports a static website to `out/` when you run `npm run build`. Use `npm run dev` for local development; `next start` does not support static exports. To preview the exported website, optionally run `npx serve@14 out` (downloads the preview utility on first use).

Production builds use Next.js's bundled Webpack option because Turbopack failed to launch its CSS-processing subprocess during deployment preparation on Windows.

1. Use the repository `https://github.com/Chinmay-Anmulwar/Chinmay_Anmulwar`. Its default Pages address is `https://chinmay-anmulwar.github.io/Chinmay_Anmulwar/`.
2. Push this project's source files to its `main` branch. The existing `.gitignore` excludes dependencies, build output, and local environment files.
3. In the repository's **Settings > Pages**, select **GitHub Actions** as the source.
4. Run **Deploy portfolio to GitHub Pages** from the Actions tab, or rerun the initial job if Pages was not enabled when it started.

`.github/workflows/deploy.yml` installs dependencies, runs lint and type checks, builds the static website, and deploys `out/`. Subsequent pushes to `main` publish automatically. The workflow gets the public site URL and base path from GitHub Pages for metadata, assets, and resume links; no username or deployment secrets need to be inserted into the workflow. Local development uses the domain root unless `NEXT_PUBLIC_BASE_PATH` is set.

Images are served directly without Next.js server-side image optimization, and the social preview image is generated at build time. Email links continue to open the visitor's email application. GitHub Pages does not run a Node.js backend.

## Architecture and implementation plan

The first phase follows these boundaries:

1. Initialize the empty workspace with App Router, strict TypeScript, Tailwind and linting.
2. Establish pure-white, charcoal, orange and gold design tokens and shared typography.
3. Add factual, typed content from the supplied resume and portfolio brief.
4. Compose the homepage from reusable, server-rendered section components.
5. Isolate interactive navigation, subtle Motion reveals and the lazy-loaded 3D experience in small client components.
6. Validate lint, types, the production build and responsive browser interactions.

```text
src/
  app/
    globals.css             Design tokens, shared components and breakpoints
    layout.tsx              Local fonts, document metadata and skip link
    page.tsx                Homepage composition
    not-found.tsx           Accessible 404 page
    opengraph-image.tsx      Generated social sharing image
    icon.svg                Brand favicon
  components/
    layout/                 Responsive navigation
    sections/               Hero, projects, about, expertise, experience, contact
    three/                  Lazy-loaded Canvas, scene and static fallback
    ui/                     Section headings and Motion reveal component
  assets/
    chinmay-anmulwar.png     Supplied portrait, rendered with Next.js Image
  data/
    portfolio.ts            Typed profile, projects, skills and experience
public/
  chinmay-anmulwar-resume.pdf
```

Tailwind v4 exposes the palette and font tokens with `@theme inline`. The editorial layouts and 3D framing use named CSS classes. GSAP is intentionally absent because this phase has no advanced timeline animation requirement.

## Design and accessibility

- Pure white `#FFFFFF`, charcoal `#20201F`, orange `#E65D16`, restrained gold `#F5C24C`.
- Local Manrope and DM Sans variable fonts, IBM Plex Sans for the hero name, and a serif accent.
- Semantic headings, focus indicators, skip link and native keyboard-operable project disclosures.
- Mobile disclosure navigation with Escape-to-close and focus return.
- The hero displays the supplied portrait with responsive sizing, a blur placeholder, and preloading. Static hosting serves the original image directly.
- About pairs the biography with a career-interests panel covering internships, research opportunities, and early-career roles, with a link to contact.
- The original 3D components remain in `src/components/three` for possible reuse, but are not rendered or loaded by the current homepage.

## Content provenance and unfinished materials

The resume supplied as `D:/chinmay_anmulwar_resume.pdf` is the source for identity, education, CGPA, tools, internship dates, experience and hackathon participation. The EV charging station project context comes from the user's brief. The PDF is copied unchanged for the download link.

No results, awards, patents, certifications or work history have been fabricated. Patent-oriented research is not represented as a granted patent. Hackathon entries explicitly say participant.

The following remain intentionally pending:

- Actual project photographs, demonstrations, repositories and measured outcomes. Project cards use a text-focused layout; decorative project illustrations were removed at the owner's request. Each card expands independently without stretching its neighbors.
- Technical supporting detail for the Flywire brain/connectome BMS integration.
- Verified LinkedIn/GitHub URLs: the resume text names these services but contains no URLs or PDF link annotations, so no social destinations are guessed.
- Certificate files and additional personal branding materials. The supplied portrait is displayed in the hero.
- Deployment domain: the GitHub Pages workflow supplies `NEXT_PUBLIC_SITE_URL` automatically. For other hosts, set it to the actual HTTPS origin at build time. Canonical URLs and sitemap should be added with the confirmed domain.

Contact uses `mailto:` and requires the visitor's email application. No message delivery backend, analytics, database, or advanced case-study routes are included. GitHub Pages deployment is configured; publication requires a connected repository with Pages enabled.

## Updating content

Edit `src/data/portfolio.ts` for structured resume/project content. Narrative section copy lives in the corresponding `src/components/sections` files. Replace the PDF in `public` with an updated resume using the same name. Colors, spacing and responsive styles live in `src/app/globals.css`.

## Dependency note

The current React Three Fiber release uses `THREE.Clock`, which Three.js marks deprecated. This can produce a development console warning; the scene still renders and the application does not call the deprecated API directly. Recheck upstream compatibility during dependency upgrades.

## Phase-one validation

Validated on November 27, 2026:

- ESLint with zero warnings, TypeScript, Prettier and the optimized production build passed.
- Desktop, tablet and mobile layouts were inspected in the browser, including a 320px narrow viewport. Decorative overflow found during inspection was corrected.
- Navigation, mobile menu dismissal, native project disclosures and sculpture pause/resume/rotation controls were exercised. No browser runtime errors were observed.
- Production HTTP checks returned 200 for the homepage, resume PDF, favicon and social preview PNG; an unknown route returned 404.
- SHA-256 verification confirmed that the downloadable resume matches the supplied PDF exactly.
- Reduced-motion and WebGL fallback paths were implemented and reviewed in code. Forced GPU context-loss and OS-level reduced-motion emulation were not exercised in the available browser tooling.

Local preview servers used for verification are stopped after the task. Run `npm run dev` to reopen the portfolio.

## Documentation used

- [Next.js installation and explicit lint setup](https://nextjs.org/docs/app/getting-started/installation)
- [React Three Fiber render-loop performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- Version-matched Next.js guides bundled in `node_modules/next/dist/docs/`.
