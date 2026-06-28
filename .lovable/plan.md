# Purple Hands Technology — Company Website

Going with the **Futuristic Glassmorphism** direction (dark base, purple gradient accents, frosted cards, animated gradient orbs) — best matches the brief's explicit ask for dark+purple + glassmorphism + premium SaaS feel, in the spirit of pilcommunication.com.

## Design tokens (added to `src/styles.css`)
- Background: near-black `#050506`
- Primary: purple `#9333ea`, glow `#c084fc`, secondary indigo `#6366f1`
- Glass: `rgba(255,255,255,0.03)` + `backdrop-blur-md` + `1px` white/10 border
- Fonts: **Sora** (display, headings) + **Inter** (body), loaded via `<link>` in `__root.tsx`
- Gradient text utility, soft glow shadow utility, animated pulse orbs

## Page structure (single-page, anchor nav)
All sections live on the home route `src/routes/index.tsx`, composed from section components in `src/components/sections/`:

1. **Navbar** — sticky, glass, smooth-scroll anchor links, CTA button
2. **Hero** — eyebrow badge "Founded 2024", gradient headline "Transforming Ideas Into Digital Solutions", two CTAs (Get Started, Explore Services), animated gradient orbs, hero dashboard preview image
3. **Stats strip** — animated count-up (150+ projects, 45+ clients, 12k+ LOC, 99% satisfaction)
4. **About** — two-column: copy + vision/mission glass cards, supporting tech image
5. **Services** — 3 glass cards (Website Dev, Final Year Projects, IoT) each with icon, description, sub-bullets
6. **Technologies** — grouped tech stack grid (Frontend / Backend / Database / AI & Data / IoT) with badge chips + marquee strip
7. **Projects showcase** — 3 portfolio cards with generated images (AI Chatbot, IoT Automation, Client Sites)
8. **Why Choose Us** — 5 icon+text feature cards
9. **CEO profile** — portrait + name/role/quote, glass frame with gradient halo
10. **Process timeline** — 5 horizontal steps (Requirement → Plan → Develop → Test → Deploy) with connector line
11. **Testimonials** — 2-3 quote cards in glass
12. **Contact** — two-column: contact info (email, location, socials) + form, plus map placeholder
13. **Footer** — logo, nav links, socials, copyright
14. **Floating chatbot FAB** — bottom-right, purple glow, opens a placeholder panel

## Generated images (via `imagegen`, saved to `src/assets/`)
- Hero dashboard preview
- About section infrastructure visual
- 3 project showcase images
- CEO portrait (placeholder professional headshot)

## Technical setup
- File-based route: replace placeholder `src/routes/index.tsx` with the composed landing page; add per-route SEO `head()` (title "Purple Hands Technology — Digital Solutions, Engineering Projects & IoT", meta description, OG tags)
- Update `src/routes/__root.tsx` head with site-wide title/description + Google Fonts `<link>` tags
- Tailwind v4 theme tokens in `src/styles.css` under `@theme inline`
- Section components: small, focused, all in `src/components/sections/`
- Reusable primitives: `GlassCard`, `GradientOrb`, `SectionHeading`, `AnimatedCounter`
- Animations: CSS keyframes for orb pulse + float; `IntersectionObserver`-based fade-up reveal hook; counter ticks on first viewport entry
- Chatbot FAB component with open/close state, placeholder chat panel (no AI wired up yet)
- All content static — no backend/Cloud needed for v1
- Fully responsive: mobile nav (hamburger → sheet), single-column stacks at `<md`

## Out of scope for this pass
- Real AI chatbot integration (placeholder UI only)
- Admin dashboard (mentioned in brief as "placeholder" — skipping unless requested)
- Contact form submission backend (form is UI-only with success toast)

Confirm and I'll build it.
