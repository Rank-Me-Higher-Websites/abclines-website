

# Fact-Check: Current Funnel vs abclinescorp.com

## Discrepancies Found

| Detail | Current Funnel (Wrong) | Real Website (Correct) |
|--------|----------------------|----------------------|
| On-time rate | 98.5% | **99.2%** |
| States covered | 48 states | **All 50 states** (site says "Nationwide" / "all 50 states") |
| Founding | Not mentioned | **"Trusted Since 2020"** / 5+ Years Experience |
| Location | Not mentioned | **Based in Woodridge, IL** |
| Loads delivered | Not mentioned | **10K+ Loads Delivered** |
| Services listed | Reefer, Flatbed, LTL, Expedited, Intermodal (unverified) | **Dry Van, Regional & OTR, 24/7 Dispatch, Dedicated Lanes** |
| Phone format | (630) 296-5235 | **1-630-296-5235** |
| Shipper quote form fields | Company, Contact, Phone, Email, Freight Type, Lanes, Volume | **Full Name, Phone, Email, Pickup Location, Delivery Location, Additional Info** |
| Quote turnaround | "Spot quotes within 2 hours" (FAQ) | **"Within 24 hours"** |
| Hours | Not mentioned | **Mon-Fri 6AM-8PM MST** |

## Unverifiable Claims (fabricated, should be removed or softened)
- "$1,400-$1,800/week" driver pay
- "$0.55-$0.65 CPM" pay rate
- "2,500+ miles per week guaranteed"
- "50+ Happy Drivers"
- "2022+ late-model equipment"
- "Freightliner Cascadias and Kenworth T680s" (FAQ)
- "$1M Cargo Insurance" trust badge
- "Cross-border Canada available"
- Driver and shipper testimonials (all fabricated names)
- "5.0" star rating with "Trusted by 50+ drivers"

## Plan

### 1. Fix Verified Facts Across All Components
- Change **98.5% → 99.2%** everywhere (HeroSection, ShipperSection pain points, FAQSection, CTASection)
- Change **48 states → 50 states** everywhere
- Add **"Trusted Since 2020"** badge to hero (replace or augment urgency badge)
- Add **"Based in Woodridge, IL"** to hero subtitle
- Add **"10K+ Loads Delivered"** to SocialProofBar and CTASection stats
- Fix phone to **1-630-296-5235** format everywhere

### 2. Fix Services (ShipperSection)
Replace fabricated services with the 4 real ones from the website:
- Dry Van Transportation
- Regional & OTR
- 24/7 Dispatch Support
- Dedicated Lanes

Remove: Reefer, Flatbed, LTL, Expedited, Intermodal (not listed on real site)

### 3. Fix Shipper Quote Form (ShipperForm)
Match real website fields:
- Full Name, Phone, Email, Pickup Location, Delivery Location, Additional Info
- Remove: Company Name, Freight Type multi-select, Primary Lanes, Monthly Volume

### 4. Fix FAQ Content
- Update shipper FAQ: "all 50 states" not 48, quote turnaround "within 24 hours" not "2 hours"
- Remove unverifiable specifics (CPM rates, truck models) or soften to generic language like "competitive pay" and "modern equipment"

### 5. Remove/Soften Unverifiable Claims
- Remove specific dollar amounts ($1,800/week, $0.55-$0.65 CPM) from stat badges and FAQs — replace with "Competitive Weekly Pay"
- Remove "2,500+ miles per week guaranteed" — replace with "Consistent Miles"
- Remove "50+ Happy Drivers" — replace with "Growing Team"
- Remove "2022+ equipment" specifics — replace with "Modern Fleet"
- Remove fake star rating / "5.0" and "Trusted by 50+ drivers"
- Remove fabricated testimonial names — either remove testimonials section entirely or mark as representative examples
- Remove "$1M Cargo Insurance" and "CSA Compliant" trust badges unless confirmed

### 6. Add Real Website Details
- Add "Mon-Fri 6AM-8PM MST" near phone number
- Add "Quotes within 24 hours" as a trust signal

### Files to Edit
| File | Changes |
|------|---------|
| `HeroSection.tsx` | Fix on-time rate, states, add "Since 2020", Woodridge IL, remove fake rating, fix phone |
| `SocialProofBar.tsx` | Replace stats with verified ones (10K+ loads, 50 states, 99.2%, 24/7 support) |
| `OwnerOperatorSection.tsx` | Soften unverifiable pay/miles claims |
| `ShipperSection.tsx` | Replace services with real 4, fix on-time rate |
| `ShipperForm.tsx` | Match real website form fields |
| `FAQSection.tsx` | Fix facts, remove unverifiable specifics |
| `CTASection.tsx` | Fix stats (99.2%, 50 states), soften pay claims |
| `TestimonialsSection.tsx` | Remove or add disclaimer that these are representative |
| `FloatingCTA.tsx` | Fix phone number format |

