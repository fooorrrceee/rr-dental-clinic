---
name: developing-scrollytelling
description: Builds premium scrollytelling canvas animations using Framer Motion and Next.js. Use when the user asks for a scroll-linked image sequence, apple-style product landing page, or a scrollytelling experience.
---

# Scrollytelling Landing Page Creator

## When to use this skill
- When building a premium "Apple-style" product landing page.
- When the user asks for a scroll-linked image sequence or "scrollytelling".
- When asked to animate an object transforming/assembling/evolving as the user scrolls.

## Workflow

1.  [ ] **Asset Prep:** Verify the `[FRAME_COUNT]` of images in `/public/sequence/`, named `frame_0.webp` to `frame_[N].webp`.
2.  [ ] **Component Scaffold:** Create `components/[ComponentName].tsx` as a sticky canvas container (`h: 400vh`).
3.  [ ] **Canvas Logic:** Implement `<canvas>` that is `sticky`, `top-0`, `h-screen`, `w-full`, centered, and scale-to-fit using HTML5 Canvas `drawImage()`.
4.  [ ] **Scroll Physics:** Connect Framer Motion `useScroll` (0.0 → 1.0) and `useSpring` (stiffness: 100, damping: 30) to compute the current frame index.
5.  [ ] **Content Overlay:** Add absolutely positioned `useTransform` text overlays for Beats A, B, C, and D fading in and out at specific scroll ranges.
6.  [ ] **Loading State:** Implement an animated spinner and progress bar while the sequence preloads before rendering.
7.  [ ] **Cleanup & Theming:** Ensure event listener unmounts, canvas disposal, and seamless `#050505` background blending.

## Instructions

- **Tech Stack:** Next.js 14+ (App Router), Tailwind CSS, Framer Motion, HTML5 Canvas.
- **Visual Direction:** The background of the entire page MUST be `#050505` to match the void of the images seamlessly. Headings should be `text-white/90` and body `text-white/60`. Use `text-7xl` to `text-9xl` for large titles.
- **Scroll Logic Details:**
  - `pageScrollProgress` from `useScroll` mapped via `useSpring` avoids jitter.
  - Image Index = `Math.floor(scrollProgress * FRAME_COUNT)`.
- **Animation Timings:**
  - Text enters (`y: 20px → 0`) and exits (`0 → -20px`).
  - Opacity mapping: `[start, start + 0.1, end - 0.1, end] → [0, 1, 1, 0]`.
- **Performance Rules:** Preload all frames before showing. Mobile scaling must use "contain" logic. No flicker/stutter.

## Resources
- Ensure `framer-motion` is installed.
- Required setup involves modifying `app/globals.css` to remove vertical margin/padding and matching the `#050505` background.
