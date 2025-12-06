# McCormick's Garage V2 - Component Specifications
## Structural Requirements (Design System TBD by Figma)

**Note:** This document defines the **structural and functional requirements** for each component. Figma Make should create a **fresh design system** - colors, typography, and visual style are fully open for creative interpretation.

---

## 1. Header Component

### Desktop Layout
```
[LOGO]  [McCORMICK'S GARAGE]    [Nav Links...]    [Phone]  [Book CTA]
```

### Requirements
- **Sticky** on scroll
- **Logo:** Left-aligned brand mark + text
- **Navigation:** Home, Services, Reviews, About, Contact (anchor links)
- **Phone:** Clickable tel: link with icon
- **CTA Button:** "Book Now" - primary action

### Mobile Layout
- Compact logo
- Phone icon (tappable)
- Hamburger menu icon

---

## 2. Mobile Menu Component

### Requirements
- Full-screen overlay
- Large touch targets (min 48px height for links)
- Clear close button
- Contact info always visible
- Opening hours displayed
- Smooth open/close animation

---

## 3. Hero Component

### Content
- **Trust Bar:** "30+ Years Experience - MAHA Equipment - Serving North Down"
- **Headline:** "Expert MOT Prep & Servicing in Newtownards"
- **Subheadline:** "All makes & models welcome. Reliable value for money service from your trusted local garage."
- **Primary CTA:** "Book Your Appointment"
- **Secondary CTA:** "Call: 028 91 810500"

### Mobile Layout
- Image at top with gradient overlay
- Trust bar compact
- Headline centered
- Stacked CTAs (full width)

---

## 4. About Component

### Content
**Body Text:**
> McCormick's Garage is situated at Unit 1, Glenford Way, Newtownards. With over thirty years experience in the motor trade we provide a reliable value for money service to the motorists of North Down, Ards and Belfast.

**Feature Cards:**
1. MAHA MOT Equipment - Government standard testing
2. All Makes & Models - No job too big or small  
3. Local & Trusted - Serving the community 30+ years

---

## 5. Services Component

### Service Cards Content

| Service | Description |
|---------|-------------|
| MOT Preparation | Get your car ready to pass with MAHA testing equipment |
| Full Servicing | Comprehensive servicing for all makes and models |
| Brake Testing & Repair | Discs, pads, calipers - safety-critical work |
| DPF Cleaning - 120 | Professional diesel particulate filter cleaning |
| Air Con Servicing | Complete recharge and maintenance service |
| Performance Remapping | ECU tuning for power and economy |
| EGR Valve Work | Restore engine power and improve MPG |
| Exhaust & Batteries | Full exhaust repairs and battery replacement |

### Grid
- Desktop: 4 columns
- Tablet: 2 columns
- Mobile: 1 column

---

## 6. Why Choose Us Component

### Benefits List
1. **30+ Years Experience** - "Three decades of expertise in the motor trade"
2. **MAHA MOT Equipment** - "Same equipment used in government test centres"
3. **All Makes & Models** - "From family cars to commercial vehicles"
4. **Fair, Honest Pricing** - "Reliable value for money, no hidden charges"
5. **Local & Trusted** - "Serving North Down, Ards and Belfast for over 30 years"

---

## 7. Testimonials Component

### Review Content

**Review 1:**
- 5 stars
- "I recently had a DPF clean at McCormicks garage. First class service. Staff more than helpful. Car got sorted in couple of hours and I couldn't be more pleased and very well priced. Would highly recommend."
- James P., Ford Transit

**Review 2:**
- 5 stars
- "A1 service, reasonably priced, friendly & easy to deal with."
- Sarah M., VW Golf

**Review 3:**
- 5 stars
- "Honest, reliable garage. Been coming here for years. Won't use anyone else now."
- David T., BMW 3 Series

---

## 8. Booking Section Component

### Requirements
- Split layout (online vs phone)
- Clear visual hierarchy
- Both paths equally prominent
- Opening hours visible

### Content
- Online booking benefits list
- Phone number: 028 91 810500
- Hours: Mon-Fri 8am-6pm, Sat 9am-1pm

---

## 9. Location/Contact Component

### Content
**Address:**
McCormick's Garage
Unit 1, Glenford Way
Newtownards
BT23 4BX

**Phone:** 028 91 810500

**Opening Hours:**
- Monday - Friday: 8:00am - 6:00pm
- Saturday: 9:00am - 1:00pm
- Sunday: Closed

### Requirements
- Clickable address (open in maps)
- Clickable phone number
- Map embed area

---

## 10. Footer Component

### Content
- Logo and tagline
- Quick Links: Home, Services, Reviews, Book Now, Contact
- Contact info
- Copyright: 2025 McCormick's Garage. All rights reserved.

---

## 11. Booking Modal Component

### Services for Booking:
- MOT Preparation (45 min)
- Full Service (90 min)
- Interim Service (45 min)
- DPF Cleaning (60 min) - 120 pounds
- Air Con Recharge (45 min)
- Brake Inspection (30 min)
- Diagnostic Check (30 min)
- General Repair (Quote required)

### Step Flow:
1. Service Selection
2. Date & Time Selection
3. Customer Details (Name, Phone required; Email, Vehicle, Notes optional)
4. Phone Verification (6-digit code)
5. Confirmation with summary

---

## 12. Form Components Needed

- Text Input (default, focus, error, disabled states)
- Textarea
- Select/Dropdown
- Checkbox

---

## 13. Button Components Needed

### Variants
1. **Primary** - Main CTAs (Book Now)
2. **Secondary** - Alternative actions (Call)
3. **Ghost/Outline** - Subtle actions
4. **Text/Link** - Inline actions

### Sizes
- Small, Default, Large

### States
- Default, Hover, Active, Disabled, Loading

---

## 14. Card Components Needed

- Service Card (icon, title, description, optional price)
- Review Card (stars, quote, name, vehicle)
- Feature Card (icon, title, description)

---

## 15. Icon Requirements

Icons needed for:
- Navigation (menu, close, arrow)
- Contact (phone, location, clock)
- Services (wrench, car, gauge, etc.)
- Actions (check, arrow-right)
- Social proof (star)
- Booking flow (calendar, user, check-circle)

---

**Document Version:** 2.0  
**Purpose:** Component structure requirements  
**Design System:** To be created by Figma Make
