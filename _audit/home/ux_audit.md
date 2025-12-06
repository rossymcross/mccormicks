# UX Audit: Homepage
**URL:** https://www.mccormicksgarage.co.uk/
**Audit Date:** December 2024

---

## Executive Summary
The homepage presents a basic, dated design with significant accessibility and user experience issues. While the phone number is prominently displayed (good for elderly users), the site lacks modern functionality expected by today's users.

---

## CTA Visibility and Clarity

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **No online booking CTA** | 🔴 Critical | No way to book appointments online - phone only |
| **No quote request form** | 🔴 Critical | Users must call for any pricing information |
| **No clear primary CTA button** | 🟠 High | Phone number is text-only, not a clickable button |
| **Service CTAs missing** | 🟠 High | No "Learn More" or "Book Now" buttons on service sections |

### Recommendations:
- Add prominent "Book Online" button in header
- Add "Get a Quote" form or button
- Make phone number a clickable `tel:` link on mobile
- Add CTA buttons under each service description

---

## Mobile Responsiveness

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **Navigation is image-based** | 🔴 Critical | Menu items are images, not responsive text |
| **No hamburger menu** | 🟠 High | Horizontal nav may not scale on small screens |
| **Text baked into images** | 🔴 Critical | Many text elements are images, poor for mobile |
| **Fixed-width layout** | 🟠 High | Layout appears to be fixed, not fluid |

### Recommendations:
- Convert image navigation to HTML/CSS text
- Implement responsive hamburger menu for mobile
- Use actual text instead of image text
- Implement fluid, mobile-first design

---

## Accessibility Issues

### Issues Found:
| Issue | Severity | WCAG Criteria |
|-------|----------|---------------|
| **Text in images** | 🔴 Critical | 1.1.1 Non-text Content |
| **Navigation items are images** | 🔴 Critical | 1.4.5 Images of Text |
| **Missing alt text on decorative images** | 🟠 High | 1.1.1 Non-text Content |
| **Yellow on black contrast** | 🟡 Medium | 1.4.3 Contrast (Minimum) - Needs verification |
| **No skip navigation link** | 🟡 Medium | 2.4.1 Bypass Blocks |
| **No ARIA landmarks** | 🟡 Medium | 4.1.2 Name, Role, Value |
| **"CET IN TOUCH" typo** | 🟡 Medium | Confusing for screen readers |

### Recommendations:
- Replace image text with actual HTML text
- Add proper alt text to all meaningful images
- Ensure color contrast meets WCAG AA (4.5:1)
- Add skip navigation link
- Implement proper semantic HTML structure
- Fix "CET IN TOUCH" → "GET IN TOUCH" typo

---

## Trust Signals

### Current Trust Signals:
| Signal | Present | Quality |
|--------|---------|---------|
| Years of experience | ✅ Yes | Good - "30+ years" mentioned |
| Professional equipment | ✅ Yes | Good - MAHA MOT equipment mentioned |
| Service area coverage | ✅ Yes | Basic - geographic areas listed |
| Customer reviews | ❓ Via Reviews page | Not visible on homepage |
| Certifications | ❌ No | Missing |
| Warranties/guarantees | ❌ No | Missing |
| Insurance/bonding info | ❌ No | Missing |
| Team photos/bios | ❌ No | Missing |
| Before/after work gallery | ❌ No | Missing |

### Recommendations:
- Display Google/Trust Pilot rating on homepage
- Add certification badges (if applicable)
- Include testimonial carousel
- Add "Why Choose Us" section with trust points
- Display any manufacturer approvals or training certifications
- Add team photos to humanize the business

---

## Content & Information Architecture

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **No pricing visible** | 🔴 Critical | Users can't budget or compare |
| **No service times shown** | 🟠 High | No indication of how long services take |
| **No opening hours** | 🔴 Critical | Users don't know when they can visit |
| **No business account info** | 🟠 High | Fleet managers can't find relevant info |
| **Generic service descriptions** | 🟡 Medium | No detail on what each service includes |

### Recommendations:
- Add pricing or price ranges where possible
- Display estimated service durations
- Add prominent opening hours in footer/header
- Create dedicated business/fleet section
- Expand service descriptions with what's included

---

## Technical Issues

### Issues Found:
- Site built on older platform (appears to be basic HTML/template)
- No visible analytics integration
- No cookie consent banner (GDPR compliance)
- No structured data (Schema.org markup)
- No visible SSL certificate indicator in screenshots

### Recommendations:
- Modernize platform (WordPress, modern CMS, or custom build)
- Implement Google Analytics and Tag Manager
- Add GDPR-compliant cookie consent
- Add local business schema markup for SEO
- Ensure HTTPS is properly configured

---

## Competitive Disadvantages

1. **No online booking** - Competitors likely offer this
2. **No instant quotes** - Price transparency is expected
3. **Dated design** - May signal outdated practices
4. **Poor mobile experience** - Critical for users searching on-the-go
5. **No customer reviews visible** - Reduces trust for new visitors

---

## Priority Fixes

### Immediate (Critical):
1. Add online booking capability
2. Display opening hours prominently
3. Fix accessibility issues (image text → HTML)
4. Add clickable phone number for mobile

### Short-term (High):
1. Implement mobile-responsive design
2. Add pricing information
3. Display customer reviews on homepage
4. Create quote request form

### Medium-term:
1. Redesign with modern UI/UX
2. Add business/fleet account information
3. Create content for all user personas
4. Implement SEO best practices

---

## Scoring Summary

| Category | Score | Notes |
|----------|-------|-------|
| CTA Clarity | 2/10 | Phone only, no online actions |
| Mobile Responsiveness | 2/10 | Image-based, not responsive |
| Accessibility | 2/10 | Multiple WCAG violations |
| Trust Signals | 4/10 | Some present but not leveraged |
| Overall UX | 2.5/10 | Major improvements needed |

