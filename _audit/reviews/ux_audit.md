# UX Audit: Reviews Page
**URL:** https://www.mccormicksgarage.co.uk/reviews
**Audit Date:** December 2024

---

## Executive Summary
The reviews page shows customer testimonials but lacks the credibility markers modern users expect. Reviews appear manually added without dates, names, or verification, reducing their trust value.

---

## CTA Visibility and Clarity

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **No "Write a Review" CTA** | 🟠 High | No way for customers to add reviews |
| **No link to Google/Trust Pilot** | 🔴 Critical | No verifiable external review source |
| **No "Book Now" CTA** | 🟠 High | Reviews should convert visitors |

### Recommendations:
- Add "Book Now" or "Get a Quote" CTA on reviews page
- Link to Google Business Profile reviews
- Add "Leave us a review" CTA linking to Google

---

## Mobile Responsiveness

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **Text readability** | 🟡 Medium | Long review text may be hard to read on mobile |
| **No carousel/pagination** | 🟡 Medium | Reviews appear as single long page |

### Recommendations:
- Implement review cards or carousel
- Optimize typography for mobile reading

---

## Accessibility Issues

### Issues Found:
| Issue | Severity | WCAG Criteria |
|-------|----------|---------------|
| **Grammatical error** | 🟡 Medium | "What are customers are saying" |
| **No semantic markup** | 🟡 Medium | Reviews not using proper quote/cite tags |
| **Yellow text on black** | 🟡 Medium | Contrast should be verified |

### Recommendations:
- Fix grammatical error
- Use proper semantic HTML (<blockquote>, <cite>)
- Verify color contrast meets WCAG AA

---

## Trust Signals

### Current Trust Signals:
| Signal | Present | Quality |
|--------|---------|---------|
| Customer testimonials | ✅ Yes | Poor - no attribution |
| Review count | ❌ No | Missing |
| Star ratings | ❌ No | Missing |
| External verification | ❌ No | Critical - no Google/Trust Pilot |
| Review dates | ❌ No | Missing |
| Customer photos | ❌ No | Missing |
| Response from business | ❌ No | Missing |

### Recommendations:
- Embed Google Reviews widget
- Display aggregate star rating
- Add review count
- Include reviewer names (even first name + initial)
- Add dates to reviews
- Show business responses to reviews

---

## Content & Information Architecture

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **Anonymous reviews** | 🔴 Critical | No names reduces credibility |
| **No dates** | 🟠 High | Reviews could be years old |
| **Limited reviews** | 🟠 High | Only 2 reviews visible |
| **No categorization** | 🟡 Medium | Can't filter by service type |
| **Grammar error** | 🟡 Medium | Unprofessional heading |

### Recommendations:
- Add reviewer first names at minimum
- Display review dates
- Show more reviews or link to full review page
- Allow filtering by service type
- Fix grammatical error

---

## Priority Fixes

### Immediate (Critical):
1. Fix grammatical error ("What are customers are saying")
2. Add link to Google Reviews
3. Display aggregate rating

### Short-term (High):
1. Add reviewer attribution (names/initials)
2. Add review dates
3. Show more reviews
4. Add "Book Now" CTA

### Medium-term:
1. Implement Google Reviews widget
2. Add star rating display
3. Allow customers to leave reviews
4. Create review categorization by service

---

## Scoring Summary

| Category | Score | Notes |
|----------|-------|-------|
| CTA Clarity | 2/10 | No conversion CTAs |
| Trust Value | 2/10 | Anonymous, undated reviews |
| Content Quality | 3/10 | Grammar error, limited reviews |
| Accessibility | 4/10 | Basic issues |
| Overall UX | 3/10 | Needs significant improvement |

