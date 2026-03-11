

# Put Logo Inline with Badges on Mobile

Currently the logo and orange badges are in a flex-column on mobile, stacking vertically. Change to a single horizontal row on mobile so the logo sits next to the badges, saving vertical space.

## Change: `src/components/HeroSection.tsx` (lines 99-109)

- Change the outer flex container from `flex-col` to `flex-row items-center` on all screens, wrapping as needed
- Remove the `self-start` wrapper div around the logo — just render it inline
- This puts the logo and badges on the same horizontal line on mobile, reducing vertical space

```
Before:  flex flex-col lg:flex-row
After:   flex flex-row flex-wrap items-center
```

The logo (`h-14` on mobile) will sit left of the badges, wrapping naturally if needed.

