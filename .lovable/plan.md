

## Problem Found

On mobile (line 114), the "Trusted Since 2020" badge and the logo share a single `flex-row` container. The logo occupies ~40px on the left, so the badge gets pushed right-of-center. It also has an extra `ml-2` adding more offset.

## Fix

Change the mobile wrapper (line 114) from `flex-row items-center` to `flex-col items-start` so the badge drops to its own row. Then wrap the badge in a `w-full flex justify-center` container so it centers across the full screen width. Remove the `ml-2` from the badge.

**Only the orange badge positioning changes. The logo element stays untouched.**

### In `src/components/HeroSection.tsx` (lines 113-120):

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

Changes:
- Wrapper: `flex-row items-center` → `flex-col items-start`
- Badge: removed `ml-2`, wrapped in `w-full flex justify-center`
- Logo `img` tag: completely unchanged

