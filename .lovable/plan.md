

## Fix: Center the "Trusted Since 2020" badge on mobile

**Problem**: On mobile (lines 114-120), the badge and logo share a single `flex-row` container, so the badge gets pushed right by the logo and appears off-center.

**Fix in `src/components/HeroSection.tsx` (lines 113-120)**:

Change the mobile wrapper from `flex-row` to `flex-col` so the badge drops to its own row, then wrap the badge in a full-width centered container. Remove the `ml-2` from the badge. The logo `img` tag stays exactly the same.

```tsx
{/* Mobile: logo on top, badge centered below */}
<div className="flex sm:hidden flex-col items-start gap-2">
  <img src={abcLogo} alt="ABC Lines logo" className="h-10 w-auto" />
  <div className="w-full flex justify-center">
    <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      Trusted Since 2020 · Woodridge, IL
    </div>
  </div>
</div>
```

**What changes**:
- Wrapper direction: `flex-row` → `flex-col` (badge gets its own row)
- Badge wrapper: new `w-full flex justify-center` div ensures perfect centering
- Removed `ml-2` from badge that added extra left offset
- Logo element: untouched

