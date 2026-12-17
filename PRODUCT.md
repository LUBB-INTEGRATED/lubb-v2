# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary market is Saudi B2B. Three segments, per `Documents/LUBB/Website/docs/INFORMATION-ARCHITECTURE-V2.md` §2:

| Segment | Situation | Decision maker | Typical cycle |
|---|---|---|---|
| Scale-ups (10–50 staff) | Running operations on Excel and WhatsApp, scattered marketing, identity that looks small | Owner / CEO | 4–8 weeks |
| E-commerce stores (Salla / Zid) | Revenue ceiling, slow storefront, no link between store, stock and accounting | Founder / digital-ops manager | 2–6 weeks |
| Established companies (50+ staff) | Legacy systems, compliance pressure, ageing infrastructure | Committee: CTO, CFO, CIO, procurement | 3–6 months |

Their job on the site: understand what LUBB does, judge whether LUBB can carry their whole digital operation, and book a session with an architect.

Second market: the Netherlands. A LUBB founder/partner lives and works there and serves Dutch clients; there is no Dutch entity yet. The English edition serves this audience and international visitors. Who the Dutch buyer is (sector, size) is **not yet defined**.

## Product Purpose

LUBB Integrated (لُبّ المتكاملة) builds and runs a company's whole digital operation under one roof: website, internal systems, automation, infrastructure, identity, marketing and content. The website exists to turn qualified visitors into booked architecture sessions.

Success = qualified session bookings from the three Saudi segments (and Dutch clients via the English edition), with each lead reaching the team and receiving a reply within the promised time.

## Positioning

"The digital operating layer for Saudi businesses" (طبقة التشغيل الرقمية للشركات السعودية). LUBB is neither a marketing agency nor a software house: eight services are delivered as one engineered system by one in-house team, under one contract and one point of accountability, replacing the five vendors a growing company usually juggles.

One-line positioning (from `LUBB_IDENTITY.md`): "LUBB builds websites, systems, and automation for Saudi businesses that want to grow without operational chaos." / «لُبّ تبني المواقع، الأنظمة، والأتمتة للشركات السعودية التي تريد النمو بدون فوضى تشغيلية.»

The name: لُبّ means the core, the essence, the kernel. The founder is an architect by training; LUBB treats digital systems as structured space and peels away complexity to reach the inevitable solution.

## Operating Context

- **Buyer journey** (IA v2 §4): awareness via search, the knowledge hub, LinkedIn and AI-search citations → evaluation via solutions, services, case studies and About (people) → decision on the contact page.
- **Conversion** (confirmed 2026-12-15): primary action is "Book a project architecture session" (احجز جلسة معمارية لمشروعك). LUBB promises an initial reply within 4 business hours. Next steps as published in the contact content: reply within 4 hours → meeting within 48 hours → proposal within 5 days.
- **Qualifying form**, ordered easy → hard: full name, company, email, WhatsApp number, company stage (founding / operating / expanding locally / large organisation), primary service, optional description of the challenge. **No budget question**: budget is set after the session.
- WhatsApp is the default business channel in Saudi Arabia; Saudi decision makers read Arabic first.
- Sales are diagnosis-led: LUBB does not sell fixed packages on the site; it sells the diagnosis plus the solution.

## Capabilities and Constraints

**Services, all real and sellable today** (confirmed 2026-12-15; routes from IA v2 §3):

1. Web platforms — `/services/web-platforms`
2. ERP & digital transformation — `/services/erp-transformation`
3. Operations systems & automation — `/services/operations-automation`
4. IT infrastructure & cloud — `/services/it-cloud`
5. Brand & creative — `/services/brand-creative`
6. Digital marketing & content — `/services/marketing-content`
7. Visual production — `/services/visual-production`
8. Photography studio (in-house team and equipment) — `/services/photography-studio`

**AI assistant**: an Arabic-speaking AI assistant on Telegram that issues invoices and summarises sales inside a delivered system. It is real and can be demonstrated on video or screens.

**Compliance wording**: solutions are built with ZATCA (e-invoicing) and PDPL requirements in mind. Do **not** claim certification, "fully compliant" or "100% compliant".

**Languages**: Arabic and English at launch, both complete. Arabic is RTL under `/ar` (or a locale segment) with correct hreflang. The Arabic edition is written natively, not translated.

**Headquarters**: Riyadh, Saudi Arabia. The Netherlands is represented by a person, not an office.

**Codebase**: Next.js 15 App Router, plain CSS layers in `app/styles/` (tokens, base, components, one file per page type), shared parts in `components/site/`. The visual system is in `DESIGN.md`. Every IA v2 page exists in Arabic (root) and English (`/en`) on this system; the old English-only `app/(site)` pages were removed and their URLs redirect (2026-12-16). The knowledge hub waits for real articles.

**Open decisions (do not invent)**:

- Where form leads go (email address and/or CRM)
- WhatsApp and phone numbers
- Riyadh street/district address
- Saudi CR number; whether a Dutch registration will exist
- Team names, roles and photos
- Dutch buyer profile
- Final domain (docs mention `lubb.sa`; code uses `lubbintegrated.com`)

## Brand Commitments

- **Name**: LUBB Integrated / لُبّ المتكاملة; short form LUBB / لُبّ.
- **Logo**: the official square-Kufic «لب» mark with the «لُبّ LUBB» wordmark, from `Documents/LUBB/Design/lubb_logo-01.svg` (petrol #1b4c58 + gold #c5a061), inlined as `components/site/LubbLogo.tsx`.
- **Palette**: the five brand colours (charcoal, cream, petrol teal, burgundy, gold) in version A "petrol", with a rose→apricot gradient for action and accents (user decisions 2026-12-16). Tokens and rules live in `DESIGN.md` and `app/styles/tokens.css`.
- **Personality** (brand doc): inevitable, calm, infinite, architectural transparency. LUBB_IDENTITY adds: modern, technical, trusted, Saudi-first, practical, outcome-oriented.
- **Voice**:
  - Professional, direct, engineered, local.
  - Speaks in outcomes and product language, not agency language.
  - No hype. Never «الرائدة», «الأفضل» or «نقدم لكم», and no "leading/best" claims.
  - Arabic that reads as native Saudi business Arabic, never translated.
  - No spiritual or occult phrasing.
- **Claims policy** (LUBB_IDENTITY): no "only company in Saudi that…", no enterprise-ERP-vendor claim, no named case studies without client approval, and no autonomous-AI-does-everything claim. Human-approved AI workflows are fine.

## Evidence on Hand

**Real client work** (each needs client approval before it is named; no approvals recorded yet):

- **Abak**: ERP, live in production. `Documents/LUBB/Clients/Abak`
- **Turbo Car Rental**: identity, website, social. `Clients/Turbo Car Rental`
- **Belqees restaurant**: logo, website. `Clients/belqees-restaurant`
- **Natiqh**: brand architecture, website, platform. `Clients/Natiqh`
- **Alsabahi Group**: site, IA and content. `Clients/Alsabahi Group (1)`
- **atlasvarkeer**: Dutch client. `Clients/atlasvarkeer`
- **OnlineStore**: research and design. `Clients/OnlineStore`

**Other assets**:

- AI assistant on Telegram, which can be demonstrated.
- Brand and strategy documents: `Documents/LUBB/Foundation/Lubb_brand.md`, `Website/docs/INFORMATION-ARCHITECTURE-V2.md`, `Website/docs/LUBB-Website-Content-V4.md`, the "who we are" content file in `Website/docs/`, and `Website/PublicWebsite/docs/LUBB_IDENTITY.md`.
- Company profile: `Design/Lubb Profile.pdf` and the Arabic profile PDF and HTML.
- Font files: Thmanyah Sans and Thmanyah Serif Display (woff2), in `Website/PublicWebsite/public/fonts/thmanyah/`.

**Absences that must not be fabricated**:

- Approved case studies, metrics or results.
- Testimonials or quotes.
- Team bios or author names.
- Client logos.
- Phone numbers, addresses, registration numbers.
- Awards or press.

**Fabricated in the current draft and to be removed**:

- Mavera, Nukhbat, RabwaTech and Van Dijk, with their metrics.
- Testimonials attributed to Faisal Al-Harbi, Noura Al-Qahtani and Bram van der Meer.
- Article authors.
- Phone numbers +966 11 482 9100 and +31 20 808 4210.
- Dashboard figures inside `HeroSection` and `AnimatedServicesSection`.

## Product Principles

1. **Proof or silence.** Every claim, number, client and person shown is real and approved. Where proof is missing, say less rather than invent.
2. **Arabic is the original.** Saudi buyers get a native Arabic experience with full parity. English serves the Netherlands and international visitors and is never a stripped-down copy.
3. **Sell the diagnosis.** The site moves visitors toward an architecture session, not a price list. It qualifies without asking for budget, and honours the 4-hour reply promise.
4. **One system, not eight vendors.** Services are always presented as connected parts of one operating layer, with one team accountable for the whole.
5. **Calm clarity over noise.** Explain complex systems plainly. The buyer should feel the order LUBB brings before they talk to anyone.

## Accessibility & Inclusion

- Full right-to-left support and Arabic legibility at parity with English; bidirectional content (Latin product names inside Arabic text) must read correctly.
- Mobile visitors on WhatsApp-first habits are a primary audience: phone and WhatsApp must be one tap away.
- No WCAG conformance level has been set by the owner yet. The 2026-12-15 audit measured against WCAG 2.2 AA.
