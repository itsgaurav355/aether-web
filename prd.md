# Product Requirements Document (PRD)
## Luxury Automotive Brand — Marketing & Branding Website

**Version:** 1.0
**Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion / GSAP
**Prepared for:** Development handoff / build reference

---

## 1. Overview

### 1.1 Purpose
A single-page (or short multi-section) premium branding website for a luxury/exotic car company. The site's job is to make the brand feel expensive, cinematic, and desirable within the first 3 seconds of load, and to convert interested visitors into **test drive bookings** via a CTA form at the end of the journey.

### 1.2 Goals
- Establish an aspirational, high-end brand impression (dark, cinematic, high-contrast aesthetic)
- Showcase the vehicle(s) with strong visual storytelling
- Guide the visitor through a scroll-driven narrative (hero → design → performance → craftsmanship → gallery → CTA)
- Capture qualified leads through a "Book a Test Drive" form
- Perform well on mobile despite heavy visuals/animation

### 1.3 Non-Goals
- Not an e-commerce/checkout site (no online purchase flow)
- Not a full inventory/configurator system (can be a future phase)
- Not a CMS-driven blog (static/marketing content only, unless specified later)

### 1.4 Success Metrics
- Lighthouse Performance score ≥ 85 (mobile), ≥ 95 (desktop)
- CTA form submission rate tracked via analytics event
- Scroll depth ≥ 75% average session (indicates engagement with animation-led storytelling)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms

---

## 2. Brand & Visual Direction

### 2.1 Aesthetic
**Dark, cinematic, high-contrast** — inspired by brands like Bugatti, Rolls-Royce, Aston Martin, Porsche digital campaigns.

- **Background:** Near-black (`#0A0A0A` / `#0D0D0D`) as the dominant canvas
- **Accent color:** One signature accent (e.g., deep red `#C8102E`, gold `#C9A24B`, or brand-specific color) used sparingly for CTAs, highlights, and hover states
- **Contrast:** Sharp whites (`#F5F5F5`) against deep blacks; avoid mid-grays except for secondary text
- **Imagery:** Full-bleed, high-resolution car photography/video with dramatic lighting, reflections, and shadow play
- **Texture:** Subtle grain/noise overlay, glass-morphism panels sparingly, chrome/metal gradient accents on details (rims, badges)

### 2.2 Typography
- **Display/Headline font:** A tall, elegant serif or high-contrast sans (e.g., "Canela", "Söhne", "Neue Haas Grotesk Display", or similar premium font) — used big and bold for hero statements
- **Body font:** Clean, neutral sans-serif (e.g., "Inter", "Suisse Int'l") for readability
- **Type scale:** Generous — hero headline 64–120px desktop, tight letter-spacing on large text, wide tracking on small uppercase labels (e.g., section eyebrows like "PERFORMANCE")

### 2.3 Motion Language
- Slow, deliberate easing (no bouncy/playful motion) — think `cubic-bezier(0.22, 1, 0.36, 1)` or similar "premium ease"
- Parallax depth on scroll
- Reveal-on-scroll for text (mask/clip-path reveals, not simple fades)
- Horizontal scroll or pinned sections for gallery/feature storytelling
- Cursor-reactive micro-interactions on desktop (magnetic buttons, image tilt)
- Smooth scrolling library (Lenis) for buttery scroll feel

---

## 3. Site Structure / Page Sections

Single long-scroll landing page with the following sections in order:

### 3.1 Hero Section
- Full-viewport video/image background of the car (looping cinemagraph or subtle video loop)
- Large brand wordmark/logo (top-left or centered)
- Headline + sub-headline (brand tagline, e.g., "Engineered Beyond Reason")
- Scroll-down indicator (animated)
- Sticky nav bar appears after scroll (transparent → solid on scroll)
- **Animation:** Text mask reveal on load, subtle Ken Burns zoom on background media, fade-in nav

### 3.2 Brand Statement / Manifesto
- Short, punchy brand philosophy statement (1–2 sentences), large typography, centered
- Minimal, mostly whitespace/black-space to let it breathe
- **Animation:** Words/lines reveal sequentially as user scrolls (staggered clip-path or opacity+translateY)

### 3.3 Design & Silhouette Showcase
- 360°-feel showcase: car image(s) from multiple angles, or a horizontal-scroll gallery pinned to viewport
- Callout annotations on hover (e.g., pointing to specific design details — LED signature, diffuser, badge)
- **Animation:** Pinned section (scroll-jacked) revealing different angles/details as user scrolls through it; image swap or crossfade tied to scroll progress

### 3.4 Performance / Specs Section
- Key stats displayed big: 0–100 km/h time, top speed, horsepower, torque
- Animated counters that count up when section enters viewport
- Optional: animated speed line / progress bar graphic
- **Animation:** Number count-up, staggered reveal of stat blocks, subtle background video (road blur/motion) 

### 3.5 Craftsmanship / Interior Section
- Split-screen or alternating image+text blocks showcasing interior materials, leather stitching, handcrafted details
- Emphasis on premium materials copy (leather, carbon fiber, aluminum)
- **Animation:** Alternating slide-in-from-left/right on scroll, image zoom-on-hover

### 3.6 Gallery / Media Section
- Grid or horizontal-scrolling gallery of high-res shots (exterior, interior, detail shots)
- Optional lightbox on click
- **Animation:** Staggered grid reveal, horizontal drag/scroll gallery with momentum

### 3.7 Testimonial / Heritage (optional, confirm with client)
- Quote from a brand founder, designer, or notable owner
- Brand heritage/timeline strip (year milestones) — animated horizontal timeline

### 3.8 CTA Section — "Book a Test Drive"
- Full-width dark section, high contrast, most prominent CTA on the page
- Headline: e.g., "Experience It Yourself"
- **Form fields:**
  - Full Name (required)
  - Email (required, validated)
  - Phone Number (required, validated)
  - Preferred Location/Dealership (dropdown, if multi-location)
  - Preferred Date/Time (date picker, optional)
  - Model of Interest (dropdown, if multiple models)
  - Message/Notes (optional, textarea)
  - Consent checkbox (privacy policy / marketing opt-in)
- Submit button with loading + success state animation
- Success confirmation (inline message or modal): "Thank you — our team will contact you within 24 hours."
- **Animation:** Form fields fade/slide in on scroll, floating label inputs, button micro-interaction on hover/click, success state transition (checkmark animation)

### 3.9 Footer
- Logo, navigation links, social icons, legal links (privacy, terms)
- Newsletter signup (optional)
- Minimal, dark, understated compared to rest of page

---

## 4. Functional Requirements

### 4.1 Navigation
- Sticky header, transparent on hero, solid/blurred background on scroll
- Smooth-scroll anchor links to sections
- Mobile: hamburger menu with full-screen overlay nav (animated open/close)

### 4.2 CTA Form
- Client-side validation (required fields, email/phone format) using `react-hook-form` + `zod`
- Server-side handling via Next.js Route Handler (`/app/api/test-drive/route.ts`)
- Email notification to sales team on submission (e.g., via Resend/SendGrid/Nodemailer)
- Optional: store submissions in a database (Supabase/Postgres) or forward to CRM (HubSpot/Salesforce) — **needs confirmation**
- Spam protection: honeypot field + optional reCAPTCHA/Turnstile
- Loading, success, and error states clearly designed

### 4.3 Responsiveness
- Fully responsive: desktop (1440px+), laptop (1024–1439px), tablet (768–1023px), mobile (< 768px)
- Scroll-jacked/pinned animations should gracefully degrade to simpler fade/slide animations on mobile (performance + UX reasons)
- Touch-friendly tap targets (min 44x44px)

### 4.4 Performance
- Next.js `<Image>` component with responsive sizes, AVIF/WebP formats
- Video backgrounds: compressed, muted, `playsinline`, lazy-loaded, poster image fallback
- Route-level code splitting (default in Next.js App Router)
- Font optimization via `next/font`
- Animation libraries loaded efficiently (avoid layout thrashing; use `transform`/`opacity` only where possible)
- Respect `prefers-reduced-motion` — provide reduced-motion fallback for all major animations

### 4.5 SEO & Meta
- Proper meta tags, Open Graph, Twitter Card images
- Semantic HTML structure (proper heading hierarchy)
- `sitemap.xml`, `robots.txt`
- Structured data (Organization / Vehicle schema, if applicable)

### 4.6 Analytics & Tracking
- Google Analytics 4 / Plausible integration
- Event tracking: CTA clicks, form submissions, scroll depth, section views
- Optional: Meta Pixel / LinkedIn Insight tag for retargeting

---

## 5. Technical Architecture

### 5.1 Stack
| Layer | Choice |
|---|---|
| Framework | Next.js 14+ (App Router, Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS variables for theme tokens |
| Animation | Framer Motion (component-level) + GSAP + ScrollTrigger (pinned/scroll-jacked sections) |
| Smooth scroll | Lenis |
| Forms | react-hook-form + zod validation |
| Email | Resend or Nodemailer (via Route Handler) |
| Hosting | Vercel (recommended, native Next.js support) |
| Fonts | next/font (Google Fonts or self-hosted premium font) |
| Icons | Lucide React |
| CMS (optional) | Sanity or Contentful, if client wants to edit copy/images without a dev — **needs confirmation, adds scope** |

### 5.2 Folder Structure (suggested)
```
/app
  /page.tsx                 → main landing page
  /api/test-drive/route.ts  → form submission handler
  /layout.tsx
/components
  /hero
  /manifesto
  /design-showcase
  /performance-stats
  /craftsmanship
  /gallery
  /cta-form
  /footer
  /nav
  /ui (buttons, inputs, shared primitives)
/lib
  /animations (shared motion variants, easing configs)
  /validations (zod schemas)
/public
  /images
  /video
```

### 5.3 Content/Asset Requirements (from client)
- High-resolution car photography (exterior 8–12 angles, interior 6–8 shots, detail shots 5–10)
- Looping background video (hero) — 10–20 sec, compressed, no audio needed
- Logo files (SVG, transparent PNG)
- Brand color codes / existing brand guidelines (if any)
- Copywriting: headline, manifesto statement, spec numbers, craftsmanship copy — **can be drafted by us if not provided**
- Dealership/location list (for form dropdown, if applicable)
- Legal copy: privacy policy, terms (links or content)

---

## 6. Open Questions / Decisions Needed

1. Is this for a **single hero model** or should the site support **multiple models** (with a model switcher)?
2. Do you have existing **brand guidelines** (logo, exact colors, fonts) or should we define these from scratch?
3. Where should **test drive form submissions** go — email inbox, CRM (HubSpot/Salesforce), or a simple database we build a dashboard for?
4. Do you need **multi-location/dealership selection** in the form, or is this a single-location brand?
5. Will the client need to **edit content themselves** (via a CMS) or is a fully static/hardcoded site acceptable for v1?
6. Do you already have **photography/video assets**, or do we need to source stock/AI-generated placeholder visuals for the first draft?
7. Any specific **competitor sites** you love the feel of (e.g., a specific Bugatti/Aston Martin/Porsche campaign page) to use as a visual reference?

---

## 7. Suggested Build Phases

| Phase | Scope |
|---|---|
| **Phase 1** | Static structure, layout, typography system, base components, responsive skeleton |
| **Phase 2** | Visual polish — imagery integration, color/theme finalization, real content |
| **Phase 3** | Animation layer — scroll reveals, pinned sections, hero motion, micro-interactions |
| **Phase 4** | CTA form — validation, backend route, email/CRM integration, success states |
| **Phase 5** | Performance pass, accessibility (reduced motion, alt text, focus states), SEO, analytics, QA across devices |
| **Phase 6** | Deployment (Vercel), final client review, launch |

---

## 8. Accessibility Considerations
- All animations respect `prefers-reduced-motion: reduce`
- Sufficient color contrast for body text against dark backgrounds (WCAG AA minimum, even within a dark theme)
- Form fields have proper labels, error messaging, and keyboard navigation support
- Video backgrounds muted by default with no auto-playing audio
- Alt text on all meaningful images

---

*This PRD covers the structure, visual direction, and technical plan needed to build a premium, animation-rich Next.js site for a luxury car brand. Once the open questions in Section 6 are answered, this document can be finalized and used directly as a build brief for development.*