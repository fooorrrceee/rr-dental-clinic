# Findings & Constraints

## Discovery
1. **North Star**: Primary goal is user contact (name, address, phone, purpose). Accessible via highly visible forms and a minimalistic, empathetic natural language chatbot.
2. **Integrations**: Free integrations only. Google Reviews, Lybrate, Practo for testimonials. Map widget for directions.
3. **Source of Truth**: Config-driven setup (JSON or similar) containing branding, services, testimonials, and contact info, making it a reusable template. No backend/CMS needed beyond config.
4. **Delivery**: Vercel via GitHub import.
5. **Behavioral Rules**: Family-friendly, highly trustworthy, credible persona.

## Technical Constraints & Brainstorming
## Technical Constraints & Brainstorming
**1. Chatbot Architecture:** 
To keep logic simple and zero-cost, we use a custom React chat component (Frontend Shell) that handles basic patient inquiries via local state. It maintains a premium, empathetic feel with predefined greetings and a confirmation state, but does not rely on an external LLM backend. This is an intentional architectural choice for maximum stability and zero latency.

**2. Review Integrations (Google/Practo/Lybrate):**
Using raw APIs for these platforms often requires paid accounts or complex auth. The most reliable free approach for static sites is using **Elfsight widgets** (free tier). The user will define their widget IDs in `clinic-config.json`, and our React components will simply embed the corresponding scripts.

**3. Location/Maps:**
Use a standard free Google Maps `<iframe>` constructed dynamically from `clinic-config.json -> location.mapsUrl`.

**4. Contact Forms:**
Use **Formspree** (free tier gives 50 submissions/month, zero backend required).

## Design & UX Directives (The 20 Principles)
1. **Human-First Hero:** Real photos of team/patients, not stock tools.
2. **Micro-Interactions:** Subtle scroll animations (e.g. floating tooth).
3. **Value Prop Above Fold:** Clear H1 with location and niche.
4. **Direct Booking:** Sticky header with high-contrast "Book Now".
5. **High-Contrast Typography:** 18px+ body, 40px+ headings.
6. **Social Proof:** Live Google Reviews widget.
7. **Transparent Pricing/Insurance:** Table of accepted insurance/starting costs.
8. **Meet the Doctor:** Personal 2-3 sentence bio to reduce anxiety.
9. **High-Speed:** WebP compressed images, <2s load.
10. **Mobile-First:** Thumb-friendly CTA at bottom of screen.
11. **Calming Palette:** Soft blues/greens/warm earth tones (Wait for specific branding).
12. **Before/After Gallery:** Slider component for real cases.
13. **FAQ Section:** Accordion style to save space.
14. **Video Tour:** Embedded video/play button of the clinic.
15. **White Space:** Generous padding (`py-20`) to avoid clutter.
16. **Accessibility (WCAG):** High contrast text/backgrounds.
17. **Live Map:** Embedded iframe for instant directions.
18. **Emergency Callout:** Red-tinted alert bar for same-day appointments.
19. **Authentic Photography:** Lifestyle shots of actual clinic.
20. **Confirmation State:** Friendly "See you soon!" redirect after booking.

## Aesthetic & Design System (Phase 3)
1. **Soft UI Evolution (Neumorphism 2.0)**
   - *Keywords*: Soft shadows, subtle gradients, rounded corners (12-16px), monochromatic, tactile.
   - *Technical*: `box-shadow: inset + outset`, same-color palette, minimal contrast.
   - *Biomorphic*: Nature-inspired shapes, flowing forms.
2. **Bento Grid Layout**
   - *Keywords*: Modular, clean, organized, information-dense, modern.
   - *Technical*: CSS Grid, varying card sizes, consistent gaps (16-24px).
3. **Color System Rules**
   - Use the **60-30-10 rule** (60% dominant background, 30% secondary cards/elements, 10% accent CTA).
   - Ensure **WCAG AA compliance** (4.5:1 text contrast).
   - Create semantic color tokens (e.g., `--color-success`, `--color-error`).
   - Test explicitly in both **light and dark modes**.
   - **DON'T:** Use more than 3 primary colors.
   - **DON'T:** Use pure black (#000) on pure white (#FFF) - too harsh.
   - **DON'T:** Rely on color alone for information (accessibility).
   - **DON'T:** Use low-contrast grey text (#CCC on #FFF).

## Animation & Micro-Interaction Directives

### 1. Micro-Interactions
**Button Interactions:**
- Hover Effects: Scale up (`transform: scale(1.02)`), Lift (`translateY(-2px)` + shadow), Ripple, Glow, Border beam.
- Timing: 150-300ms, Easing: `cubic-bezier(0.4, 0, 0.2, 1)`.

**Input Focus States:**
- Focus Glow: 2-4px outline with brand color at 50% opacity, border shift, label float on focus.
- Accessibility: Always visible focus indicators (min 3px outline, 3:1 ratio).

**Card Hover Effects:**
- Premium Cards: Lift (`translateY(-4px)`), slight 3D tilt (2-3deg), glow border reveal, content slide in, and image zoom (`scale(1.05)`).

### 2. Scroll Animations
**Reveal on Scroll:**
- Fade up: 0 to 1 opacity, `translateY(20px)` to 0.
- Stagger: 100ms. Trigger: 20% in viewport. Duration/Easing: 600ms `ease-out`.

**Parallax Effects:**
- Layered Depth: Hero background 0.5x, Foreground 1.2x. Subtle only (max 20-30px). Use transform only.

**Progress Indicators:**
- Reading Progress: Top fixed bar or SVG circle, smooth linear transition.

### 3. Page Transitions
- Route Changes: Quick fade (200ms), slide (`translateX` 300ms), blur filtering, crossfades.
- Modal/Dialog: Backdrop fades first (200ms), content scales 0.95 to 1 (300ms). Reversed/faster on exit.

### 4. Loading States
- Skeleton Loaders: Shimmer effect gradient, light grey on white, 1.5s infinite ease-in-out. Match final shapes.
- Spinners/Progress: Rotating gradient circles, pulsing elements (1-2s infinite).

### 5. Advanced Effects
- Beams & Glows (Linear/Vercel Style): Animated gradient borders with conic rotation and subtle glows for CTAs and premium cards.
- Mesh Gradients: Multi-color mesh with slow hue rotation and blur for hero backgrounds.
- Glassmorphism: `backdrop-filter: blur(10px) saturate(180%)`, very subtle white transparent backgrounds.

### 6. Animation Performance Rules
- **DO:** Use `transform`/`opacity` (GPU accelerated), `will-change`, `requestAnimationFrame`, debounce scroll events, prefer CSS over JS, test on low-end.
- **DON'T:** Animate `width`/`height`/`position`, use >500ms interaction animations, block input with animations, ignore `prefers-reduced-motion`, animate scroll without throttling.

## Anti-Patterns & Accessibility Directives

### 1. UX & Design Anti-Patterns
- **Flash Over Function:** No interaction-blocking animations, no transitions >300ms, no auto-playing sound, pagination over infinite scroll.
- **Low Contrast:** Minimum WCAG AA (4.5:1), no pure white on pure black, do not rely on color alone for information.
- **Over-Cluttered Chaos:** Max 3 primary colors, 2 font families, 5 font sizes per view. Stick to an 8px grid system.
- **Mystery Meat Navigation:** Explicit icons/labels, no desktop hamburgers.
- **Mobile Hostility:** Tap targets must be at least 44x44px. No horizontal scrolling (except carousels). No hover-only interactions.
- **Performance:** CLS < 0.1, use WebP/lazy loading for images, no heavy load animations.

### 2. Form & Content Rules
- **Forms:** Labels outside inputs, error messages instead of disabled buttons, confirm before clearing.
- **Content:** Clear hierarchy, no auto-playing carousels, descriptive link text, no Lorem Ipsum.
- **Accessibility Failures:** Ensure keyboard navigation (no traps), always have alt text, visible focus indicators.
