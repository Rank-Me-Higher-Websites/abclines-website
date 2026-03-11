
Goal: fix the driver image/stat-card block so the red glow/shadow never extends lower than the image area, especially on tablet.

What I found
- In `OwnerOperatorSection.tsx`, the orange stats badge is positioned with:
  - `bottom-3` on mobile
  - `sm:-bottom-6` on tablet and up
- That `sm:-bottom-6` pushes the badge below the image block on tablet, so its red shadow/glow hangs lower than the image bottom.
- The issue is not the section background effect; it is the badge card and its shadow escaping the image composition.

Implementation plan
1. Keep the stats badge inside the image composition on tablet
   - Change the responsive positioning so the badge stays fully inside the photo block for `sm` sizes too.
   - Only allow the lower overlap effect on larger desktop if needed, likely moving the negative bottom breakpoint from `sm:` to `lg:`.

2. Adjust spacing so the composition still looks balanced
   - If keeping the badge inside makes the layout feel cramped, slightly increase the image wrapper height or bottom spacing of the image block.
   - Preserve the current mobile look while preventing the tablet overflow.

3. Soften or tighten the shadow if needed
   - If the badge is technically inside but the blur still reads as too tall, reduce the shadow spread/blur on smaller breakpoints so the glow visually stays within the image block.

Technical details
- Primary target: `src/components/OwnerOperatorSection.tsx`
- Most likely change:
  - from `className="absolute bottom-3 sm:-bottom-6 ..."`
  - to something like `className="absolute bottom-3 lg:-bottom-6 ..."`
- Possible secondary adjustment:
  - slightly increase image height or wrapper bottom spacing for `sm` screens only
  - reduce shadow intensity on mobile/tablet if still visually oversized

Expected result
- On tablet, the bottom of the truck image will no longer look shorter than the red effect.
- The stats badge will stay visually contained within the image block.
- Desktop can keep the more dramatic overlap only if it still looks intentional and does not break the section.
