# Akaal Auto Hub — Content Inventory (scraped from live site)

Source: https://www.akaalautohub.ca/ (+ /privacy.html, /terms.html)
Scraped: 2026-09-17
Method: headless browser (site is a client-rendered Vite/React SPA — plain HTTP fetch returns an empty shell)

---

## 1. Business facts (VERIFIED — carry forward as-is)

| Field | Value |
|---|---|
| Legal/trading name | Akaal Autohub |
| Address | Unit 10, 331 60th St E, Saskatoon, SK S7K 8C8 |
| Phone | (639) 637-0009 |
| Email | info@akaalautohub.ca |
| Domain | akaalautohub.ca (apex + www both resolve) |
| Business model | By appointment; after-hours drop-off may be available |
| Hours | **NOT PUBLISHED ANYWHERE ON SITE** — must get from client |

### Operational facts (from Terms of Service — real, usable copy)
- Diagnostic fee **$110**, waived if the identified issue is repaired same visit
- Quotes over **$1,000** may require a deposit
- Phone/text/online quotes are **estimates only** until physical inspection
- No additional work performed beyond quote without customer authorization
- Typical completion window **2–4 hours**, varies with parts availability
- Payment due on completion unless arranged in advance
- Customer must remove valuables; shop not liable for items left in vehicle
- Liability for damage limited to the cost of the service provided
- Warranty terms vary by service/parts, communicated at time of service

### Existing third-party stack (from Privacy Policy)
- **GoHighLevel (GHL)** — CRM + SMS/email messaging + appointment scheduling
- **AppointWise** — AI-assisted booking tool answering initial inquiries
- Live chat widget present on site (GHL/LeadConnector bubble, bottom right)
- Payment processor (unnamed) — no card data stored

> Note: Maple Auto Studio runs the same GoHighLevel/LeadConnector chat widget
> (widget ID 6a44631a4245a5c8f3fe8be3) at the marketing team's request.

### Compliance posture (already in place — reuse, don't rewrite from scratch)
- Privacy Policy written to **PIPEDA + CASL**, last updated 2026-06-30
- Explicit **SMS consent** language with STOP/HELP opt-out
- Terms of Service, last updated 2026-06-30

---

## 2. Services (VERIFIED — the real service list)

Currently presented as four categories. No pricing published anywhere.

### Basic Services
*"Essential automotive maintenance and repair services to keep your vehicle running smoothly and safely."*
- Tires and Installation
- Fluid Change
- Brake Change
- HVAC Systems
- Suspension Work
- Remote Starter Installation

### Aesthetic Services
*"Transform your vehicle's appearance with premium aesthetic modifications and enhancements."*
- Exhaust Replace
- Lift Kit & Leveling Kits
- Spacers Installation
- Alloy Wheels

### Mechanical Services
*"Professional mechanical repairs and installations for optimal vehicle performance and reliability."*
- Tire Installation & Wheel Balance
- Brake Change
- Suspension Repair
- Radiator Service
- Starter Replacement
- Alternator Change & Repair

### Professional Detailing
*"Comprehensive detailing services for all vehicle types, restoring your vehicle to showroom condition."*
- Interior/Exterior Detailing
- Semi Truck Detailing
- RV Detailing & Wheel Polish
- Engine Bay Detailing
- Headlight Restoration
- Paint Correction and Sealant
- Trim Dressing and HVAC
- Undercarriage Cleaning | Odor Removal
- Headliner Cleaning | Stain Removal | Pet Hair Removal
- 2 Step Polishing | Undercoating | Rust Proofing

### Booking form service options
Basic Services · Aesthetic Services · Mechanical Services · Professional Detailing · Custom Package
(plus a free-text "Vehicle Type" and "Additional Message")

> **Overlap problem:** "Basic" and "Mechanical" duplicate each other (brakes, tires,
> suspension appear in both). "Aesthetic" is actually performance/appearance
> *hardware* (exhaust, lift kits, wheels) — not cosmetic. Taxonomy needs rework.
>
> **Sibling-brand problem:** the Detailing category overlaps Maple Auto Studio's
> entire business (paint correction, ceramic/sealant, polishing). Needs an explicit
> decision on how the two brands divide detailing work.

---

## 3. Testimonials (3 real-sounding, 1 contaminated)

| Name | Title shown | Service tag | Quote |
|---|---|---|---|
| Emily Bishop | Business Owner | Tire Repair | "Quick service, was able to get me in last minute for tire repairs and reasonable prices" |
| Ivann Cortez | Heating Business Owner | Premium Car Wash | "**One Auto Body** did an amazing job on my truck! I brought it in for a full detail and a tire change, and they went above a..." |
| Cora Peters | Marketing Manager | Brakes Repair | "Worked after hours to ensure my car was good to go! Found issues that other mechanics did not catch or misdiagnosed. So ..." |

> **BUG ON LIVE SITE:** the Ivann Cortez review credits **"One Auto Body"** — a
> different business. Copy-pasted from another shop's reviews. Either it's a genuine
> Akaal review with the wrong shop name, or it isn't their review at all. Must be
> resolved with the client, not silently reworded.
>
> Reviews are also truncated mid-sentence ("went above a...", "So ...") with no way
> to read the rest. Job titles ("Marketing Manager", "Heating Business Owner") look
> invented. Service tags don't match the quotes ("Premium Car Wash" on a detail +
> tire change).

---

## 4. Claims made on the current site — AUDIT REQUIRED

These are all presented as fact on the live site. Several are almost certainly not
true, and some create legal/advertising exposure. **Do not carry any of these
forward without the client confirming them in writing.**

| Claim | Where | Assessment |
|---|---|---|
| "1000+ Happy Customers" / "1000+ Satisfied Customers" | Hero, stats band | Unverified |
| "5+ Years Experience" / "5+ Years of Excellence" | Hero, stats band | Verifiable — confirm founding year |
| "24/7 Service Available" | Hero stats | Contradicted by their own Terms ("by appointment", "after-hours drop-off *may* be available") |
| "50+ Services Daily" | Stats band | Implausible for a single-bay-scale independent shop |
| "99% Customer Satisfaction" | Stats band | Unverified, no source |
| "Certified technicians" / "Certified professionals" | Why Choose Us | Confirm actual certs (Red Seal / 310S / SGI accreditation?) |
| "Biodegradable products" | Why Choose Us | Unverified |
| "Water recycling system" | Why Choose Us | Unverified |
| "**Carbon-neutral operations**" | Why Choose Us | **Highest risk.** Canada's Competition Bureau greenwashing rules (Bill C-59, in force since 2026) require environmental claims be backed by adequate and proper testing / internationally recognised methodology. Remove unless substantiated. |
| "Mobile app" (×2: "Convenient Booking", 3-step process) | Features, Process | **No mobile app exists.** Straight-up false. |
| "100% satisfaction guarantee" | Why Choose Us | Conflicts with Terms §7, which says warranty terms *vary by service* |
| "Fully insured" / "comprehensive insurance coverage" | Why Choose Us | Confirm with client |
| "Most services completed within 2–4 hours" | Why Choose Us | Consistent with Terms — **keep** |
| "we'll get back to you within 2 hours" | Contact form | Confirm this is an SLA they can actually hold |
| "Eco-friendly solutions" | Hero subheadline | Unverified |

---

## 5. Current page copy (verbatim, for reference)

**Hero eyebrow:** ✨ Premium Car Care Services
**Hero headline:** Your Car Deserves the Best Care
**Hero sub:** "Experience professional car washing, detailing, and maintenance services with cutting-edge technology and eco-friendly solutions."
**Hero CTAs:** Book Service Now · View Services

**Services section:** 🔧 Professional Services → "Premium Car Services" → "Swipe left to explore more services"
**Services closer:** "Need Help Choosing? Contact our experts for personalized service recommendations" → Call (639) 637-0009

**Why Choose Us:** "Why Choose Akaal Autohub" — "We're committed to providing exceptional car care services that exceed expectations while maintaining the highest standards of quality and customer satisfaction."
Six pillars: Professional Excellency · Quick Turn around · Eco-Friendly · Premium Results · Convenient Booking · Satisfaction Guarantee

**Stats band:** "Our Success in Numbers" — "Trusted by thousands of satisfied customers"

**Process:** "Our Simple 3-Step Process"
1. Book Online — "Choose your service and schedule a convenient time through our easy online booking system or mobile app."
2. Professional Service — "Our certified technicians provide exceptional service using premium products and advanced techniques."
3. Enjoy Results — "Drive away with a pristine vehicle that looks and feels like new, guaranteed to exceed your expectations."

**Reviews:** "What Our Customers Say" — "Don't just take our word for it..."
**Reviews CTA:** 🎉 "Ready to Join Our Happy Customers?" → Call Us Now / Book Your Service

**Contact:** "Ready to Transform Your Car?" — "Schedule your appointment today and experience the Akaal Autohub difference. Professional service, premium results, guaranteed satisfaction."
**Form:** 📋 Schedule Your Appointment — "Fill out the form below and we'll get back to you within 2 hours"
Fields: Full Name* · Email Address* · Preferred Date · Service Type* · Vehicle Type · Additional Message
Submit: "Book My Service Now"
Trust line: 🔒 Your information is secure • ⚡ Quick response within 2 hours • 📞 Free consultation
> Note: phone field was **removed** from the form in the last commit ("Remove phone number field from contact form") — an odd choice for a shop whose whole CRM runs on SMS.

**Footer blurb:** "Your trusted partner for premium car care solutions. We're committed to keeping your vehicle looking its best with professional services and exceptional customer care."
**Footer tagline:** "Professional Car Care & Detailing Services in Saskatoon, SK"
**Copyright:** © 2026 Akaal Autohub. All rights reserved.

**Nav:** Home · Services · About · Testimonials · Contact · [Call Us]
> "About" is in the nav but there is no About section on the page — dead anchor.

---

## 6. Assets available in the existing repo

`/Users/khusdeepsingh/docs/AkaalAutoHub` (github.com/AkaalAutoHub/AkaalAutoHub)
- `src/assets/logo.png`, `public/logo.png` — existing logo
- `src/assets/car1.mp4`, `car2.mp4`, `car3.mp4` — hero video clips (stock)
- `src/assets/car.glb` — 3D car model (react-three-fiber)
- `public/privacy.html`, `public/terms.html` — the legal copy above

**No real photography of the shop, staff, bays, or completed work exists.**
Maple has `autoshop-app/photos/` with real category photography — Akaal has none.

---

## 7. What is MISSING and must come from the client

1. **Business hours** — not published anywhere
2. **Pricing** — zero prices on site beyond the $110 diagnostic fee in Terms
3. **Real photos** — shop, bays, team, before/after work
4. **Technician certifications** — what they actually hold
5. **Founding year** — to substantiate "5+ years"
6. **Google Business Profile** — for real reviews + hours + map embed
7. **Substantiation** for every claim in section 4, or permission to cut them
8. **The "One Auto Body" review** — whose is it?
9. **Service/brand split with Maple Auto Studio** — who owns detailing?
