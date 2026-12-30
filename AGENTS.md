# AGENTS.md — Luís Silva Portfolio Website

## 1. Objective
Build and maintain the personal engineering portfolio website for **Luís Silva**, a Full-Stack Software Engineer (5+ years of experience) based in São Paulo, Brazil (GMT-3). The site must present his production systems, engineering leadership, AI-first workflows, open-source/systems work, hackathon wins, and client websites clearly and honestly.

## 2. Grounded Profile & Contact
Use only these verified details. Never invent employers, dates, metrics, testimonials, or URLs.

- **Name**: Luís Silva
- **Title**: Full-Stack Software Engineer
- **Location / Timezone**: São Paulo, Brazil (GMT-3)
- **Email**: `luisfelipeluis49@gmail.com`
- **Phone**: `+55 (11) 94454-3446` (include only if explicitly enabled in contact config; default to email + social links)
- **GitHub**: `https://github.com/luisfelipeluis49`
- **LinkedIn**: `https://www.linkedin.com/in/luis-santana-silva` *(Note: ignore the typo `luis-santa-silva` in the GitHub bio.)*
- **Languages**: Portuguese (Native), English (C1 / Full Professional), Spanish (B1), French (A1)

### Key Career Metrics (Verified)
- **21M users**: Migrated 4 features from monolith to microservices (MongoDB → PostgreSQL) at Aprova.
- **80% faster delivery**: Shipped production features via AI-first workflows (Claude Code) and reviewed 100+ AI-generated PRs at Aprova.
- **5 engineers / 12 projects / 7 international clients**: Led engineering team at BAMHUB Media; cut bug-fixing time by 50% and hired 3 of 7 candidates.
- **60% API speedup & 200% faster rendering**: Refactored Moien API routes (2M–10M target users) and migrated SvelteKit → Svelte + Vite + Capacitor (CSR over SSR) for Android/iOS.
- **80% faster load time & Lighthouse 92**: Rebuilt Travelex Confidence website (80% faster) and built FAHZ Ambev internal platform in Angular + .NET + Nginx (Lighthouse 92) at KOODE.

## 3. Experience Timeline
Standardize on CV dates below unless the user overrides them:

1. **Independent — Software Engineer** *(São Paulo, Brazil | Oct 2026 – Present)*
   - Stack: Rust, Blood, TypeScript, React, PostgreSQL, WebAssembly, GitHub Actions.
   - Building ActaZ, a legal ERP for Brazilian law firms; maintaining Bloodgres (embeddable PostgreSQL-dialect database) and blood-pdf (HTML-to-PDF engine); contributing bug reports and fixes to open-source tools.
2. **Aprova — Software Engineer** *(Remote from Brazil | Jan 2026 – Oct 2026)*
   - Stack: Angular, NestJS, Node.js, PostgreSQL, MongoDB, AWS, SQS, Terraform, Datadog, Vitest, Jest, Claude Code.
   - Migrated 4 monolith features to microservices (MongoDB → PostgreSQL) serving 21M users; resolved concurrency issues across 5 core services using AWS SQS; managed AWS infra with Terraform; cut dev time 80% with AI-first workflows and reviewed 100+ AI PRs.
3. **BAMHUB Media — Lead Software Engineer & Full Stack Software Engineer** *(Remote from Brazil | Apr 2024 – Nov 2025; Lead from Jan 2025)*
   - Stack: Svelte 4/5, Vite, Capacitor, TypeScript, Node.js, Fastify, Supabase, Supabase Storage, Mangopay, Chart.js, Vitest, GitHub Copilot.
   - Led 5 engineers delivering 12 projects to 7 international clients; cut bug-fixing time 50%; integrated Mangopay payments/wallets; refactored Moien API (+60% response time, 2M users) and migrated SvelteKit → Svelte + Vite + Capacitor (+200% render speed); migrated JS Svelte 4 → TS Svelte 5; built design system + Chart.js across 6 product surfaces.
4. **DSHOW — Full Stack Software Engineer** *(São Paulo, Brazil | Apr 2023 – Mar 2024)*
   - Stack: JavaScript, React, Next.js, Node.js, Express, PostgreSQL.
   - Built and deployed a consumer-facing booking platform processing 30 monthly bookings.
5. **KOODE — Full Stack Software Engineer Jr.** *(São Paulo, Brazil | Jun 2022 – Dec 2022)*
   - Stack: C#, .NET, TypeScript, Angular, Flutter, Bootstrap, JavaScript, Nginx.
   - Rebuilt Travelex Confidence website (80% faster load); automated commission updates via RPA + .NET (saving 16h/month); built FAHZ Ambev internal platform in Angular + .NET + Nginx (Lighthouse 92); integrated Android/iOS identity proof SDK into Flutter app.
6. **SoluCX — Summer Internship** *(São Paulo, Brazil | Jan 2022 – Apr 2022)*
   - Stack: Python, Google Apps Script, Power BI.
   - Built CX dashboards for Tribanco and Aero Boticário (5,000+ interactions, 3 key pain points); established campaign standards reducing costs by up to 30%.
7. **Huawei - FUSP (USP) — AI Scientific Research Initiation** *(São Paulo, Brazil | Jul 2021 – Mar 2022)*
   - Stack: Python, Docker, Cloud, CSV, Pandas, Texthero.
   - Developed and deployed a Dockerized Industry 4.0 AI system to classify technical articles.
8. **Barueri Municipal Health Department — IT Intern** *(Barueri, Brazil | Mar 2019 – Jun 2020)*
   - Supported municipal health IT operations, data collection, spreadsheets, and equipment logistics.

## 4. Education & Honors
### Education
- **FIAP** — Tecnólogo, Computer Programming, Specific Applications *(2023 – 2024)*
- **Escola Politécnica da USP** — B.S. Electrical Engineering *(2021 – 2022)*
- **ITB Brasílio Flores de Azevedo** — Technical Certificate in IT *(2018 – 2020)*

### Honors & Awards
- **1st Place — Stark Bank AI Revolution Hackathon (2024)**: *Arya* (Fintech AI due diligence on GCP).
- **1st Place Tech Solutions & 4th Overall — BTG Pactual Open Finance Hackathon (2022)**: *OpenCity / MetaverseServer*.
- **1st Place (100% Grade) — ITB Final Paper Project (2020)**: *GEPETO* (TCC management & grading system).

## 5. Project Catalog (Source of Truth)
Every project must display an accurate category badge so production platforms, OSS tools, hackathons, client sites, and UI prototypes are clearly distinguished.

### Tier 1 — Featured Flagships
1. **Moien** (`https://moien.com`) — *Production · PropTech / Mobile & Web*
   - European housing rental and legally authorized sublease platform (Luxembourg / Europe, developed at BAMHUB). Handles long-term rentals, short stays, landlord sublease authorization, and automated revenue splits.
   - **Contribution**: Refactored API routes for 60% faster response time (2M–10M target users); converted SvelteKit to Svelte + Vite inside Capacitor for iOS/Android (200% faster rendering via CSR over SSR); migrated JS Svelte 4 → TS Svelte 5; integrated Supabase Storage, third-party real estate APIs, and Mangopay payments.
   - **Stack**: Svelte 5, Vite, Capacitor, TypeScript, Node.js, Fastify, Supabase, Mangopay, Chart.js.

2. **ActaZ** (`https://actaz.com.br`) — *Product / Systems · Legal ERP*
   - Closed-source cloud-based Brazilian legal ERP ("One Stop Shop") for law firms unifying institutional SSR website, CRM, legal operations (cases, deterministic deadline engine, DJEN integration, GED), and firm administration (RBAC, finances, LGPD/EOAB/CFOAB compliance) in a single compiled full-stack binary. (Product site is in Portuguese.)
   - **Highlights**: Shared-schema multi-tenancy (`firm_id`), PostgreSQL `pgvector` RAG, row-locked financial triggers, and automated multi-agent CI workflow (545+ commits).
   - **Stack**: Rust (`laravel-rust`), Inertia v3, React, TypeScript, Tailwind CSS v4, PostgreSQL 16+.

3. **Bloodgres** (`https://github.com/bloodgres/bloodgres`) — *Open Source / Systems · Database*
   - Embeddable PostgreSQL-dialect database written from scratch in Blood. Runs inside your process, in the browser as a 1.5 MiB WebAssembly module, or behind a standard PostgreSQL connection. Results are checked against a live PostgreSQL 16.
   - **Stack**: Blood, Rust, WebAssembly (WASM), TypeScript, PostgreSQL protocol, pgvector, Tokio.

4. **blood-pdf** (`https://github.com/luisfelipeluis49/blood-pdf`) — *Open Source / Systems · WASM*
   - Turns HTML and CSS into PDF without a browser, in one WebAssembly file of about a third of a megabyte. Runs on Cloudflare Workers, Node.js, Deno, Bun and in browsers. Early version, in active development.
   - **Stack**: Blood, WebAssembly (WASM), JavaScript, Cloudflare Workers, Node.js, Deno, Bun.

5. **M&Ai** (`https://github.com/M-Ai-Fintech/mai`) — *In Development · Fintech AI*
   - Platform for mergers and acquisitions work, in development. Brings together specialised AI agents, valuation and buyer matching engines, document generation and a workspace for bankers. Runs locally with demo data.
   - **Stack**: TypeScript, Deno, Next.js 16, React 19, PostgreSQL, pgvector, Mastra, Google Gemini, ONNX, Docker.

6. **Ignis (IgnisTalks)** (`https://github.com/luisfelipeluis49/ignis`) — *In Development · AI Communication*
   - Cross-cultural communication intelligence for global teams, in development (public source code). Designed to notice a missing word, a switch of language or an idiom during a meeting and help privately, without a meeting bot. First language pairs: English with Brazilian Portuguese and with Latin American Spanish.
   - **Stack**: TypeScript, Deno, Rust, PostgreSQL, AI / Real-time speech & language intelligence.

7. **lambda-pdf** (`https://github.com/luisfelipeluis49/lambda-pdf`) — *Open Source / Systems · WASM*
   - Lightweight, Skia-based HTML-to-PDF generation library (`@pdfs/lambda-pdf` on npm and JSR) with zero headless browser overhead. Compiles Rust + Skia to inline WebAssembly (`wasm32-unknown-emscripten`) bundled as a single JS module running on AWS Lambda, Cloudflare Workers, Deno, Node.js, and Bun.
   - **Stack**: Rust, TypeScript, Skia, WebAssembly (WASM), Emscripten, Cloudflare Workers, Deno, JSR, AWS Lambda.

### Tier 2 — Award-Winning Hackathons & Academic
8. **Arya** (`https://github.com/luisfelipeluis49/arya-stark`) — *Hackathon Winner (1st Place) · Fintech AI*
   - Dual-agent LLM due diligence platform built for the Stark Bank AI Revolution Hackathon (2024). Separate qualitative and quantitative evaluation agents score client risk, flag fraud/AML patterns, and power a Policy Validator Copilot for onboarding and review policies.
   - **Stack**: Python, JavaScript, LLMs, Google BigQuery, GCP App Engine.

9. **OpenCity** (`https://github.com/dpiassi/OpenCity`) — *Hackathon Winner (1st Tech / 4th Overall) · Fintech / 3D*
   - 3D mobile metaverse city simulation built for the BTG Pactual Open Finance Hackathon (2022). Connects Open Finance events (Pix, TED, investments, credit usage) to city happiness, population, and coin yield.
   - **Stack**: Unity 3D, Node.js, AWS Lambda, API Gateway, AWS RDS, AWS S3.

10. **GEPETO** (`https://github.com/Kallardian/GPT`) — *Academic Award (1st Place, 100%) · Web & Mobile*
    - Capstone (TCC) management and grading platform for ITB/FIEB combining a coordinator/student web portal with an Android mobile grading app for teachers (Role: Mobile Developer; 296 commits).
    - **Stack**: Java, Dart, TypeScript, T-SQL, ASP.NET, Android.

### Tier 3 — Client Websites & Interactive Prototypes
11. **Gammaro & Gonçalves Website** *(Built inside ActaZ, closed source)* — *Client Website · Legal / SSR*
    - Neo-classical editorial institutional SSR website for São Paulo corporate law firm Gammaro & Gonçalves Sociedade de Advogados, built as the flagship `Site/*` module inside ActaZ with OAB Provimento 205/2021 compliance.
    - **Stack**: Inertia v3, React, TypeScript, Tailwind CSS v4, SSR (ActaZ).

12. **Casa Santelle** (`https://casa-santelle.pages.dev/`) — *Client Website · Food & E-Commerce*
    - Institutional website and category-filtered digital catalog (*Cardápio Santelle*) for an artisanal Italo-Brazilian gelateria and patisserie in São Paulo, featuring WhatsApp Business ordering, corporate gifting, and LGPD-compliant contact flows.
    - **Stack**: HTML, CSS, JavaScript, HTMX 2.0.4, AVIF, Cloudflare Pages.

13. **Porto Fácil** (`https://porto-facil.vercel.app`) — *UI Prototype · Operations Dashboard*
    - Operations dashboard prototype for Porto Seguro's Porto Fácil featuring modal accuracy charts (VUC/HIC/HEC breakdown), service order (O.S.) status tracking, and client/partner management views.
    - **Stack**: Next.js (Pages Router), React, Material UI (MUI), Vercel.

14. **Aroma Coffee** (`https://aroma-coffee.vercel.app/`) — *UI Prototype · Interactive Showcase*
    - Interactive single-page product showcase prototype for a canned iced coffee brand with animated flavor-slider transitions and dynamic background color theming.
    - **Stack**: Vite, JavaScript, CSS, Vercel.

## 6. Technical & Design Standards
- **Recommended Stack**: Astro or Next.js (static export) + TypeScript (strict) + Tailwind CSS, deployable to Cloudflare Pages or Vercel with zero backend dependencies.
- **Data-Driven Content**: Store profile, experience, education, awards, skills, and projects in typed data modules (`src/data/*.ts`). Never hardcode project copy inside layout components.
- **Visual Direction**: Editorial engineering minimalism—crisp typography, high contrast (WCAG AA ≥4.5:1), generous whitespace, subtle hairline dividers, optional dark/light mode toggle. Avoid generic AI-template clichés (neon purple gradients, floating 3D blobs, fake terminal animations, or unrequested skill progress bars).
- **Honesty & Accuracy**: Label prototypes (`Porto Fácil`, `Aroma Coffee`) explicitly as prototypes, and note that `Gammaro & Gonçalves` lives inside the `ActaZ` repository.
- **Code Hygiene**: Keep files modular (≤300 lines), use semantic HTML landmarks, respect `prefers-reduced-motion`, optimize images (`webp`/`avif`), and include OpenGraph/SEO metadata.
- **Workflow Rule**: Present an architecture and visual plan first and wait for user approval before writing implementation code.

## 7. Pre-Delivery Verification Checklist
Before marking any task complete:
1. Run strict TypeScript typecheck and production build with zero errors/warnings.
2. Verify all 14 projects and every external URL resolve cleanly (no broken or typoed links).
3. Test responsive layouts at 375px (mobile), 768px (tablet), and 1440px (desktop).
4. Confirm keyboard navigation, focus states, and WCAG AA contrast in both themes.
5. Verify Lighthouse targets: Performance ≥95, Accessibility ≥95, Best Practices ≥95, SEO ≥95.
