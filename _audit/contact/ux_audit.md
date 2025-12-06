# UX Audit: Contact Page
**URL:** https://www.mccormicksgarage.co.uk/contact
**Audit Date:** December 2024

---

## Executive Summary
The contact page provides basic location information but lacks critical details like opening hours, email, and online contact options. For a garage where customers need to plan visits, this missing information creates significant friction.

---

## CTA Visibility and Clarity

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **No contact form** | 🔴 Critical | Users can only phone |
| **No email address** | 🟠 High | No alternative to phone |
| **Phone not clickable** | 🟠 High | Should be tel: link for mobile |
| **No online booking** | 🔴 Critical | Cannot book appointments |

### Recommendations:
- Add contact form for enquiries
- Display email address
- Make phone number a clickable tel: link
- Add online booking button

---

## Mobile Responsiveness

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **Non-clickable phone** | 🔴 Critical | Mobile users can't tap to call |
| **Map size** | 🟡 Medium | Map may be small on mobile |

### Recommendations:
- Implement tel: link for phone number
- Ensure map is touch-friendly on mobile
- Add "Get Directions" button for mobile

---

## Accessibility Issues

### Issues Found:
| Issue | Severity | WCAG Criteria |
|-------|----------|---------------|
| **No skip navigation** | 🟡 Medium | 2.4.1 Bypass Blocks |
| **Map accessibility** | 🟠 High | Iframe may lack proper labels |

### Recommendations:
- Add proper aria-labels to map embed
- Provide text-based directions as alternative

---

## Trust Signals

### Current Trust Signals:
| Signal | Present | Quality |
|--------|---------|---------|
| Physical address | ✅ Yes | Good |
| Phone number | ✅ Yes | Good |
| Map | ✅ Yes | Good |
| Opening hours | ❌ No | Critical missing |
| Email | ❌ No | Missing |
| Social links | ❌ No | Missing |

### Recommendations:
- Add opening hours prominently
- Display email address
- Add social media links (Facebook at minimum)
- Add parking/access information

---

## Content & Information Architecture

### Issues Found:
| Issue | Severity | Details |
|-------|----------|---------|
| **No opening hours** | 🔴 Critical | Users don't know when to visit |
| **No email** | 🟠 High | Only phone contact available |
| **No form** | 🔴 Critical | Can't enquire online |
| **Missing Blake's number** | 🟡 Medium | Performance contact mentioned elsewhere |
| **No parking info** | 🟡 Medium | Useful for visitors |
| **No accessibility info** | 🟡 Medium | Wheelchair access, etc. |

### Recommendations:
- Add opening hours (ideally with closed days highlighted)
- Add email address
- Create contact form
- Add Blake's contact for performance services
- Include parking/access information

---

## Critical Missing Information

### Opening Hours (NOT DISPLAYED)
Customers have no idea:
- What days you're open
- What time you open/close
- If you have extended hours
- If you're open weekends
- Holiday closures

### Contact Options
- Email: Not provided
- Contact form: Not available
- Online booking: Not available
- WhatsApp: Not available
- Social media: Not linked

---

## Priority Fixes

### Immediate (Critical):
1. Add opening hours
2. Make phone number clickable (tel: link)
3. Add contact form

### Short-term (High):
1. Add email address
2. Include all contact numbers (main + Blake for performance)
3. Add parking/directions info

### Medium-term:
1. Implement online booking
2. Add social media links
3. Add live chat option
4. Include accessibility information

---

## Scoring Summary

| Category | Score | Notes |
|----------|-------|-------|
| CTA Clarity | 2/10 | Phone only, not clickable |
| Information Completeness | 2/10 | Missing hours, email, form |
| Mobile Usability | 2/10 | Can't tap to call |
| Trust Signals | 4/10 | Basic location shown |
| Overall UX | 2.5/10 | Critical information missing |

