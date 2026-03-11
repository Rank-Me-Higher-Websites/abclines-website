

# Rebuild ABC Lines Landing Page as a Proper Sales Funnel

## Current State
The page has a driver recruitment focus with Hero, Why Choose Us, Benefits, Testimonials, CTA, and floating buttons. No lead capture forms, no shipper section, no structured funnel stages.

## Plan

### 1. Restructure Page Flow (Funnel Stages)

**Section order:**
1. **Hero** -- Single powerful headline with dual CTAs (drivers + shippers), urgency badge, trust signals. Keep existing content but tighten copy.
2. **Social Proof Bar** -- Compact strip: "50+ Drivers | 2,500+ Miles/Week | $1,800+ Weekly Pay | 24/7 Support"
3. **For Owner-Operators Section** -- Reuse existing benefits content (pay, equipment, home time, no-touch freight). Add a **lead capture form** inline: Name, Phone, MC#, Equipment Type (dropdown: dry van/reefer/flatbed), Years of Experience. CTA: "Get Started Today"
4. **For Shippers Section** -- New section targeting businesses. Services: Dry Van, Reefer, Flatbed, LTL, FTL, Expedited, Dedicated, Intermodal. Address pain points (late pickups, communication gaps, damage). **Lead capture form**: Company Name, Contact Name, Phone, Email, Freight Type (multi-select), Primary Lanes, Monthly Volume. CTA: "Get a Free Quote"
5. **Testimonials** -- Keep existing driver testimonials, add 1-2 shipper testimonials
6. **FAQ Section** -- New. Accordion with common questions for both audiences (pay structure, equipment age, insurance, service areas, onboarding timeline)
7. **Final CTA** -- Dual CTA: "Apply as Owner-Operator" + "Request a Shipping Quote" + phone number
8. **Minimal footer** -- Keep as-is

### 2. New Components to Create
- `src/components/SocialProofBar.tsx` -- stats strip
- `src/components/OwnerOperatorForm.tsx` -- lead capture form with zod validation
- `src/components/ShipperForm.tsx` -- shipper lead capture form with zod validation
- `src/components/ShipperSection.tsx` -- services grid + pain points + form
- `src/components/FAQSection.tsx` -- accordion FAQ

### 3. Modify Existing Components
- **HeroSection** -- Simplify to dual-audience headline, two CTAs anchoring to respective form sections
- **WhyChooseUs** -- Rename/refocus as the owner-operator value prop section, embed OwnerOperatorForm
- **BenefitsSection** -- Remove (content merged into WhyChooseUs/OwnerOperator section)
- **CTASection** -- Rebuild as dual final CTA
- **TestimonialsSection** -- Add shipper testimonials
- **FloatingCTA** -- Keep

### 4. Forms Implementation
- React Hook Form + Zod validation
- Toast notifications on submit (sonner)
- No backend needed yet -- forms show success state with "We'll contact you within 24 hours"
- Fields validated: phone format, email format, required fields, length limits

### 5. Technical Details
- Use existing shadcn components: Input, Select, Textarea, Accordion, Form, Button
- Keep existing dark theme and red accent design system
- Add `framer-motion` is NOT needed -- use CSS transitions
- Forms use `react-hook-form` + `@hookform/resolvers` + `zod` (already installed)

### Files Changed
| File | Action |
|------|--------|
| `src/pages/Index.tsx` | Restructure section order |
| `src/components/HeroSection.tsx` | Dual-audience hero |
| `src/components/SocialProofBar.tsx` | Create |
| `src/components/OwnerOperatorSection.tsx` | Create (value props + form) |
| `src/components/OwnerOperatorForm.tsx` | Create |
| `src/components/ShipperSection.tsx` | Create (services + pain points + form) |
| `src/components/ShipperForm.tsx` | Create |
| `src/components/FAQSection.tsx` | Create |
| `src/components/TestimonialsSection.tsx` | Add shipper testimonials |
| `src/components/CTASection.tsx` | Dual final CTA |
| `src/components/BenefitsSection.tsx` | Delete |
| `src/components/WhyChooseUs.tsx` | Delete (merged) |

