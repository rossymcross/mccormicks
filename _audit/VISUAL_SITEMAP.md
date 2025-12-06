# McCormick's Garage - Visual Sitemap
**Audit Date:** December 2024

---

## Site Architecture Diagram

```mermaid
graph TD
    subgraph "McCormick's Garage Website"
        HOME["🏠 Homepage<br/>/"]
        
        subgraph "Working Pages"
            SERVICES["🔧 Services<br/>/services"]
            REVIEWS["⭐ Reviews<br/>/reviews"]
            CONTACT["📍 Contact<br/>/contact"]
        end
        
        subgraph "Broken Pages ❌"
            REMAP["🚫 Performance Remapping<br/>/performance-remapping<br/>BROKEN"]
            DPF["🚫 DPF Cleaning<br/>/dpf<br/>BROKEN"]
            AIRCON["🚫 Air Con<br/>/air-con<br/>BROKEN"]
        end
        
        HOME --> SERVICES
        HOME --> REVIEWS
        HOME --> CONTACT
        HOME -.->|"Broken Link"| REMAP
        HOME -.->|"Broken Link"| DPF
        HOME -.->|"Broken Link"| AIRCON
    end
    
    subgraph "External Systems"
        GMAP["🗺️ Google Maps<br/>(Embedded)"]
        PHONE["📞 Phone Only<br/>028 91810500"]
    end
    
    CONTACT --> GMAP
    HOME --> PHONE
    SERVICES --> PHONE
    REVIEWS --> PHONE
    CONTACT --> PHONE
    
    style REMAP fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style DPF fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style AIRCON fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style HOME fill:#51cf66,stroke:#2f9e44,color:#fff
    style SERVICES fill:#74c0fc,stroke:#1c7ed6,color:#fff
    style REVIEWS fill:#74c0fc,stroke:#1c7ed6,color:#fff
    style CONTACT fill:#74c0fc,stroke:#1c7ed6,color:#fff
```

---

## User Flow Diagram

```mermaid
flowchart TD
    START["👤 User Arrives"] --> HOME["Homepage"]
    
    HOME --> |"Click Navigation"| NAV{"Navigation Choice"}
    
    NAV --> |"Services"| SERVICES["Services Page"]
    NAV --> |"Reviews"| REVIEWS["Reviews Page"]
    NAV --> |"Contact"| CONTACT["Contact Page"]
    NAV --> |"Performance/DPF/AirCon"| BROKEN["❌ Domain Parking Page"]
    
    SERVICES --> |"No CTA"| PHONE["📞 Must Phone"]
    REVIEWS --> |"No CTA"| PHONE
    CONTACT --> |"No Form"| PHONE
    
    BROKEN --> |"User Frustrated"| LEAVE["😠 User Leaves"]
    PHONE --> |"Business Hours Only"| WAIT["⏰ Wait or Call Back"]
    PHONE --> |"Answer"| BOOK["✅ Appointment Made"]
    
    style BROKEN fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style LEAVE fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style BOOK fill:#51cf66,stroke:#2f9e44,color:#fff
    style PHONE fill:#ffd43b,stroke:#fab005,color:#000
```

---

## Missing Integrations

```mermaid
graph LR
    subgraph "Current State"
        SITE["McCormick's Website"]
        GMAP["Google Maps ✅"]
        SITE --> GMAP
    end
    
    subgraph "Missing Integrations ❌"
        BOOKING["Online Booking System"]
        GREVIEWS["Google Reviews Widget"]
        EMAIL["Email Contact Form"]
        SMS["SMS Updates"]
        SOCIAL["Social Media Links"]
        PAYMENTS["Online Payments"]
    end
    
    SITE -.->|"Not Connected"| BOOKING
    SITE -.->|"Not Connected"| GREVIEWS
    SITE -.->|"Not Connected"| EMAIL
    SITE -.->|"Not Connected"| SMS
    SITE -.->|"Not Connected"| SOCIAL
    SITE -.->|"Not Connected"| PAYMENTS
    
    style BOOKING fill:#e9ecef,stroke:#adb5bd
    style GREVIEWS fill:#e9ecef,stroke:#adb5bd
    style EMAIL fill:#e9ecef,stroke:#adb5bd
    style SMS fill:#e9ecef,stroke:#adb5bd
    style SOCIAL fill:#e9ecef,stroke:#adb5bd
    style PAYMENTS fill:#e9ecef,stroke:#adb5bd
```

---

## Navigation Path Analysis

### Primary Conversion Path (Current)
```
Homepage → Services → Phone Call → Wait → Book
                ↓
            3+ steps, phone-only conversion
```

### Ideal Conversion Path (Recommended)
```
Homepage → Service Page → Online Booking → Confirmation
                ↓
            3 steps, 24/7 availability
```

---

## Page Relationship Matrix

| From \ To | Home | Services | Reviews | Contact | Remap | DPF | AirCon |
|-----------|------|----------|---------|---------|-------|-----|--------|
| **Home** | - | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Services** | ✅ | - | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Reviews** | ✅ | ✅ | - | ✅ | ❌ | ❌ | ❌ |
| **Contact** | ✅ | ✅ | ✅ | - | ❌ | ❌ | ❌ |

**Legend:** ✅ = Working Link | ❌ = Broken Link | - = Same Page

---

## Recommended Site Structure (V2)

```mermaid
graph TD
    subgraph "Proposed V2 Architecture"
        HOME2["🏠 Homepage"]
        
        subgraph "Services Hub"
            SERVICES2["🔧 All Services"]
            MOT["MOT Preparation"]
            SERVICING["Car Servicing"]
            REPAIRS["Repairs & Diagnostics"]
            DPF2["DPF Cleaning"]
            AIRCON2["Air Con"]
            REMAP2["Performance Remapping"]
            EGR["EGR Deletion"]
        end
        
        subgraph "Trust & Engagement"
            ABOUT["About Us"]
            REVIEWS2["Reviews"]
            GALLERY["Work Gallery"]
            FAQ["FAQ"]
        end
        
        subgraph "Conversion"
            BOOKING2["📅 Online Booking"]
            QUOTE["💬 Get Quote"]
            CONTACT2["📍 Contact"]
        end
        
        HOME2 --> SERVICES2
        SERVICES2 --> MOT
        SERVICES2 --> SERVICING
        SERVICES2 --> REPAIRS
        SERVICES2 --> DPF2
        SERVICES2 --> AIRCON2
        SERVICES2 --> REMAP2
        SERVICES2 --> EGR
        
        HOME2 --> ABOUT
        HOME2 --> REVIEWS2
        HOME2 --> GALLERY
        HOME2 --> FAQ
        
        HOME2 --> BOOKING2
        HOME2 --> QUOTE
        HOME2 --> CONTACT2
        
        MOT --> BOOKING2
        SERVICING --> BOOKING2
        DPF2 --> BOOKING2
        AIRCON2 --> BOOKING2
        REMAP2 --> QUOTE
    end
```

---

## Key Findings Summary

1. **43% of navigation is broken** - Critical issue
2. **No online booking system** - Major conversion barrier
3. **No external platform integrations** - Missing trust signals
4. **Flat site structure** - Limited SEO opportunity
5. **No contact forms** - Phone-only contact
6. **Missing specialty pages** - Lost organic search traffic

