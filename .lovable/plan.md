

## Reduce top gap above logo on desktop

The hero container has `pt-6 sm:pt-14` (line 107). The `sm:pt-14` applies from 640px up, including desktop. Reducing it by 60% means `14 * 0.4 = 5.6` → round to `sm:pt-6`. We can add a separate `lg:pt-6` to only affect desktop, keeping tablet at `sm:pt-10` as a middle ground, or simply reduce `sm:pt-14` to `sm:pt-6` since the screenshot shows the gap is large at all non-mobile sizes.

**Change in `src/components/HeroSection.tsx` line 107:**
- `sm:pt-14` → `sm:pt-6` (reduces top padding from 3.5rem to 1.5rem on sm+)

Single line change, no other files affected.

