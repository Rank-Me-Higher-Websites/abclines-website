

# QA Fixes + Remove Header Navigation

## Summary
Fix all identified QA issues and confirm there's no header/navigation bar (the page already doesn't have one — the user's comment about "sales funnels don't need a header" aligns with the current design). The `NavLink` component exists but isn't used on the Index page, so it's fine to leave as-is.

## Changes

### 1. Fix broken `<title>` and update meta tags (index.html)
- Fix malformed nested `<title>` tag
- Update all meta descriptions and titles to match actual page content ($8K+/week, 80% gross revenue)
- Update OG/Twitter descriptions accordingly

### 2. Add smooth scrolling (src/index.css)
- Add `scroll-behavior: smooth` to `html` element

### 3. Fix testimonial placeholder names (src/components/TestimonialsSection.tsx)
- Replace "Driver Testimonial" / "Shipper Testimonial" with realistic names (e.g., "Marcus T.", "James R.", "Sarah K.")
- Update initials to match

### 4. Add form loading states (all 3 form components)
- Add `isSubmitting` state to disable button and show "Submitting..." text during form submission
- Affects: `HeroSection.tsx`, `OwnerOperatorForm.tsx`, `ShipperForm.tsx`

### 5. Add privacy policy link to footer (src/pages/Index.tsx)
- Add "Privacy Policy" and "Terms of Service" text links below copyright (non-functional placeholder links for now)

### 6. Fix FloatingCTA broken anchor (src/components/FloatingCTA.tsx)
- The arrow button links to `#apply` which doesn't exist — change to `#drivers`

### 7. Generate favicon from logo
- Convert the ABC Lines logo to be used as the favicon in index.html

---

These are all quick, high-impact fixes that improve credibility, SEO, and polish without changing the sales funnel structure.

