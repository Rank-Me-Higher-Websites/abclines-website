

## Correcting Info Based on Real Company Data

### What's Wrong Now vs. Real Info

From the uploaded document, ABC Lines' **Owner Operator Position** offers:

| Real Info | Current Site Status |
|---|---|
| 80% of gross revenue | Says "competitive per-mile pay" / "Top Pay" — vague/misleading |
| 2,500–3,500 weekly miles | Says "consistent miles" — no specifics |
| Gross: $8K/week | Not mentioned |
| Dry-Van freight only | Correctly mentioned in benefits, but form offers Reefer/Flatbed/Step Deck options |
| Fuel Cards provided | Not mentioned |
| 24/7 Dispatch | Correctly mentioned |
| Cargo Insurance included | Not mentioned |
| Liability Insurance included | Not mentioned |
| 2 years CDL-A experience required | Form says 1-2 years is an option — should be 2+ minimum |
| ELD & PrePass provided | Not mentioned |
| 1099 Position (Business corp needed) | Not mentioned |
| Escrow $2,500 | Not mentioned |
| $2,500/driver referral bonus | Not mentioned |
| $2,000 sign-up bonus | Not mentioned |
| Clean inspection bonus | Not mentioned |

### Changes Across Files

**1. `OwnerOperatorSection.tsx` — Update benefits list**
Replace generic benefits with real offerings:
- "80% of gross revenue"
- "2,500–3,500 weekly miles ($8K+ gross/week)"
- "Dry van freight only — no-touch"
- "$2,000 sign-up bonus"
- "$2,500/driver unlimited referral bonus"
- "Fuel cards, ELD & PrePass provided"
- "Cargo & liability insurance included"
- "24/7 dispatch with top dispatchers"
- "Clean inspection bonus"

Update the stat card: replace "Top Pay" → "80%" with subtitle "Gross Revenue", keep "50 States", replace "Modern Fleet" → "$8K+" with subtitle "Weekly Gross".

**2. `OwnerOperatorForm.tsx` — Fix equipment & experience options**
- Remove Reefer, Flatbed, Step Deck from equipment types (dry van only — or remove the field entirely since it's always dry van)
- Change experience options to start at 2+ years (remove "1-2 years"): "2–3 years", "3–5 years", "5–10 years", "10+ years"
- Add a note about 1099 position / business corporation requirement

**3. `FAQSection.tsx` — Update driver FAQ answers with real numbers**
- Pay structure: "80% of gross revenue. 2,500–3,500 weekly miles with gross around $8K/week. Plus a $2,000 sign-up bonus and $2,500 unlimited referral bonus per driver."
- Equipment: mention dry van only, ELD and PrePass provided
- Authority FAQ: clarify this is a 1099 position, business corporation needed, $2,500 escrow
- Add FAQ about insurance: cargo + liability insurance included

**4. `HeroSection.tsx` — Update stat badges**
- Change "Competitive Weekly Pay" → "$8K+/Week Gross"
- Keep "All 50 States"
- Keep "Modern Fleet" or change to "80% Gross Revenue"

**5. `SocialProofBar.tsx` — No changes needed** (stats are about loads/coverage, not driver pay)

**6. `CTASection.tsx` — No changes needed** (general stats, not driver-specific claims)

**7. `ShipperSection.tsx` — Minor: confirm "Dry Van Transportation" is the only freight type listed** (already correct)

