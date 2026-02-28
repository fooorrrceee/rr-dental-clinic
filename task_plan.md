# Task Plan: RR Dental Clinic Website

## Phase 0: Initialization
- [x] Create project memory files (`task_plan.md`, `findings.md`, `progress.md`)
- [x] Create project constitution (`gemini.md`)

## Phase 1: Blueprint
- [x] Answer Discovery Questions
- [x] Define JSON Data Schema (`clinic-config.json`) in `gemini.md`
- [x] Brainstorm architectural approach for chatbot and external reviews
- [x] Break down the UI/UX tasks into bite-sized chunks

## Phase 2: Link
- [x] Initialize Next.js (TypeScript, Tailwind) project in a temporary sub-directory or root
- [x] Validate empty `clinic-config.json` ingestion

## Phase 3: Architect (UI Tasks)
- [x] T1: Setup brand tokens inside Tailwind Config (`brand-identity` skill)
- [x] T2: Create Global Layout, Navbar & Emergency Callout Bar
- [x] T3: Create Hero Section (Human-first, Micro-interactions)
- [x] T4: Create Services Grid Component & Insurance/Pricing Table
- [x] T5: Create Team/Dentist Profiles Component (Meet the Doctor bio)
- [x] T6: Create Testimonial/Google Reviews Embed Section
- [x] T7: Create FAQ Accordion Component
- [x] T8: Create Contact Section (Form + Map) & Confirmation State
- [x] T9: Build Custom Chatbot Component (Frontend Shell) <!-- id: 5 -->
- [x] T10: Create Before/After Gallery Component
- [x] T11: Create Video Tour Placeholder Component
- [x] T12: Responsive layout audit, Performance (WebP), Accessibility (WCAG), Final polish

## Phase 4 & 5
- [ ] Stylize & Trigger (Deploy to Vercel)

## Phase 6: Expansion
- [ ] Build `dental-templater` skill: Uses this architecture to automatically construct new clone websites via an agent QnA flow.
