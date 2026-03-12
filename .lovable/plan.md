

## Put logo and "Trusted Since 2020" badge on the same row (mobile)

**What the user wants**: On mobile, the logo and orange badge should sit side-by-side in one row, with the badge centered in the remaining space.

**Fix in `src/components/HeroSection.tsx` (lines 113-122)**:

Change the mobile wrapper back to a horizontal `flex-row`, but use `flex-1` on the badge wrapper so it centers within the remaining space after the logo.

```tsx
{/* Mobile: logo + badge in one row */}
<div className="flex sm:hidden flex-row items-center gap-2">
  <img src={abcLogo} alt="ABC Lines logo" className="h-10 w-auto" />
  <div className="flex-1 flex justify-center">
    <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      Trusted Since 2020 · Woodridge, IL
    </div>
  </div>
</div>
```

**Key difference from the old broken version**: Previously the badge had no `flex-1` wrapper, so it wasn't centering in the remaining space. Now the badge sits in a `flex-1 flex justify-center` container, which centers it within the space to the right of the logo rather than across the full screen width. This keeps them on one line while the badge appears visually centered.

