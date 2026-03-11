

## Fix: Center the "Trusted Since 2020" badge on mobile

**Problem**: On mobile (iPhone 15, 390px), the badge sits inline next to the logo in a left-aligned flex row, so it appears off-center.

**Solution**: Separate the logo and badge into two rows on mobile — logo left-aligned on its own line, badge centered below it.

**Changes in `src/components/HeroSection.tsx`** (lines 113-120):

Replace the mobile block from a single flex row to a stacked layout:
- Row 1: Logo, left-aligned
- Row 2: Badge, centered (`flex justify-center`)

```tsx
{/* Mobile: logo on top, badge centered below */}
<div className="flex sm:hidden flex-col gap-2">
  <img src={abcLogo} alt="ABC Lines logo" className="h-10 w-auto" />
  <div className="flex justify-center">
    <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      Trusted Since 2020 · Woodridge, IL
    </div>
  </div>
</div>
```

This keeps the logo left-aligned and centers the pulsing badge below it on mobile, matching the centered feel of the rest of the hero content.

