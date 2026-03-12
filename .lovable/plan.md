
Issue found (confirmed from code + your live screenshot, not guessing):
- In `src/components/HeroSection.tsx` mobile block, the row is:
  - logo on the left
  - badge inside `flex-1 flex justify-center`
- That centers the badge only inside the remaining space after the logo, not across the full row width.  
- Result: on iPhone 15 the “Trusted Since 2020 · Woodridge, IL” badge appears shifted right.

Plan to fix (touching only the top orange-badge container):
1. Edit only the mobile header block in `HeroSection` (the section with logo + trusted badge).
2. Replace current `flex` row structure with a 3-column layout on mobile (`auto | 1fr | auto`).
3. Keep the real logo exactly where it is in the left column (no logo movement).
4. Keep the trusted badge in the center column, centered with `justify-self-center` / `flex justify-center`.
5. Add an invisible right-side spacer that matches logo width (using a hidden duplicate logo element) so left/right columns are balanced and center is mathematically true center.
6. Do not touch tablet/desktop blocks or other hero elements.

Technical sketch:
```text
[ Logo ] [   Trusted Badge Centered   ] [ Invisible spacer same width as logo ]
```

Validation after implementation:
- Mobile 390px (iPhone 15): trusted badge center aligns to container midpoint while logo stays left.
- Quick check at 375px/320px for no overlap or clipping.
- Confirm “Now Hiring Drivers & Accepting Freight” row remains unchanged.
