
Goal: fix the truck image area so the red background/glow does not extend taller or lower than the truck image composition, especially on tablet.

What I found
- The issue is likely not the stats badge anymore.
- In `OwnerOperatorSection.tsx`, the whole section uses `glow-accent`, which adds a large pseudo-element glow:
  - centered on the section
  - `width: 50%`
  - `height: 60%`
- Because that glow is attached to the entire section, it can visually extend beyond the actual truck image block and make the image area look “smaller” than the red effect.

Implementation plan
1. Remove the section-wide glow from the driver section
   - Stop using the broad `glow-accent` effect on the entire `OwnerOperatorSection`.
   - Keep the dot pattern/background if it still looks good.

2. Add a truck-image-scoped glow instead
   - Place the red effect inside the image composition wrapper only.
   - Make it absolutely positioned inside the image block, with `overflow-hidden` / matching border radius so it cannot appear taller than the images.

3. Tune tablet sizing
   - Reduce the glow height/spread on tablet so it stays visually contained within the truck image area.
   - Keep desktop slightly stronger if needed, but still clipped to the image wrapper.

Technical details
- Primary file: `src/components/OwnerOperatorSection.tsx`
- Supporting style may be adjusted in `src/index.css`
- Likely change:
  - remove `glow-accent` from the section class
  - add a dedicated decorative glow element inside the image wrapper around the truck/driver images
  - clip that glow with the same rounded container boundaries

Expected result
- The red effect will belong to the truck image block instead of the full section.
- On tablet, the glow will no longer look taller than the truck image.
- The section keeps the same visual style, but the effect will feel controlled and intentional.
