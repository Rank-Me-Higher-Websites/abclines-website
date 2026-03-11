

# Mobile & Responsive QA Fixes

## Issues Identified

1. **Hero logo too large on mobile** — `h-24` (96px) eats half the viewport on small screens
2. **Hero section has no height constraint** — content stacks tall on mobile, form pushes way down
3. **Forms are oversized on mobile** — padding, input heights, and button sizes not optimized for small screens
4. **CTA buttons in hero are too high** — should come after the form on mobile, not before
5. **Owner-Operator section images + floating stat card** overlap awkwardly on small screens
6. **No header to remove** — confirmed, page has no header (already correct for funnel)
7. **Footer logo too large on mobile** — `h-24` is excessive

## Changes

### 1. HeroSection.tsx — Mobile-first responsive fixes
- Shrink logo: `h-14 sm:h-20 lg:h-24` (from `h-24 sm:h-32`)
- Reduce hero padding on mobile: `pt-6 pb-8` (from `pt-10 pb-12`)
- Shrink h1 on mobile: `text-2xl` (from `text-3xl`)
- Make stat badges smaller on mobile
- Move CTA buttons below form on mobile (reorder with `order` classes)
- Compact the hero form: smaller padding `p-4`, smaller button `py-4`
- Hide the optional "message" textarea on mobile to shorten the form
- Reduce badge text and gaps on mobile

### 2. OwnerOperatorForm.tsx — Compact mobile form
- Reduce padding: `p-4 sm:p-8` (from `p-5 sm:p-8`)
- Smaller inputs with `h-9` on mobile
- Smaller button: `py-4 sm:py-6`

### 3. ShipperForm.tsx — Compact mobile form
- Same treatment: `p-4 sm:p-8`, `h-9` inputs, `py-4 sm:py-6` button
- Reduce textarea rows on mobile

### 4. OwnerOperatorSection.tsx — Fix image/stat overlap on mobile
- Shrink images on mobile: `h-36` (from `h-48`)
- Reduce stat card text size and padding on mobile
- Reduce section padding: `py-12 sm:py-24`

### 5. ShipperSection.tsx — Mobile spacing
- Reduce section padding: `py-12 sm:py-24`
- Compact service cards on mobile

### 6. CTASection.tsx — Mobile spacing
- Reduce section padding and button sizes on mobile

### 7. SocialProofBar.tsx — Already looks fine, minor tightening

### 8. Index.tsx — Footer logo
- Shrink footer logo: `h-14 sm:h-20 lg:h-24` to match hero

### 9. TestimonialsSection.tsx — Compact mobile cards
- Reduce card padding on mobile

### 10. index.css — Mobile hero overlay
- Make hero overlay darker on mobile for better text readability

These changes focus on making every section mobile-first with compact forms, properly sized logos, balanced button placement, and consistent spacing across breakpoints.

