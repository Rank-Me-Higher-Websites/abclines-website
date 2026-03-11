

# Make the Funnel Less "Dry" - Visual Upgrade Plan

The current funnel is visually monotonous: every section is a flat dark gray box with text. There's no motion, no texture, no visual rhythm. Here's what to fix:

## 1. Add Scroll Animations (Fade-in on Scroll)
- Create a simple `useScrollReveal` hook using IntersectionObserver
- Apply fade-up animations to section headings, cards, benefit items, and form blocks
- Elements slide up and fade in as they enter the viewport — adds life without being distracting

## 2. Add Visual Texture Between Sections
- Add subtle diagonal or curved SVG dividers between sections (dark-to-darker transitions)
- Add faint radial gradient "glow" spots behind key sections (red glow behind driver section, subtle warm glow behind CTA)
- These break the flat, same-color-block look

## 3. Add Animated Stat Counters
- In the SocialProofBar and CTA stats, animate numbers counting up when they scroll into view
- "10K+" counts from 0 to 10K, "99.2%" counts up, etc. — draws the eye and feels dynamic

## 4. Add Hover Micro-interactions
- Service cards in ShipperSection: subtle scale + glow on hover (some of this exists, enhance it)
- Benefit checkmarks in OwnerOperatorSection: staggered entrance animation
- Testimonial cards: subtle lift/shadow on hover

## 5. Add Accent Decorations
- Subtle dotted or line patterns in section backgrounds (CSS-only, no images)
- Floating decorative elements: faint red gradient circles in corners of sections
- Thin red accent line running along left edge of benefit lists

## 6. Add a "Why ABC Lines" Visual Strip
- Between the Owner-Operator and Shipper sections, add a horizontal strip with 3-4 icons + short stats in a visually distinct style (darker bg, red border top/bottom) to break rhythm

## Files to Create/Edit

| File | Change |
|------|--------|
| `src/hooks/useScrollReveal.ts` | New hook — IntersectionObserver fade-in |
| `src/index.css` | Add animation keyframes, glow utilities, dot-pattern backgrounds, section divider styles |
| `src/components/SocialProofBar.tsx` | Animated counters, enhanced styling |
| `src/components/OwnerOperatorSection.tsx` | Scroll reveal on benefits, decorative accents |
| `src/components/ShipperSection.tsx` | Scroll reveal, enhanced card hovers |
| `src/components/TestimonialsSection.tsx` | Scroll reveal, card hover effects |
| `src/components/FAQSection.tsx` | Scroll reveal |
| `src/components/CTASection.tsx` | Animated counters, enhanced glow background |
| `src/components/HeroSection.tsx` | Subtle entrance animation for hero content |
| `src/components/SectionDivider.tsx` | New — reusable SVG curved/diagonal divider |
| `src/pages/Index.tsx` | Add dividers between sections |

All CSS-only or lightweight JS. No new dependencies needed.

