# Lead Generation Website — Architecture & Implementation Guide

This guide covers the design and implementation of a high-converting lead generation site using React. Replace placeholders like `[BUSINESS TYPE]`, `[PRIMARY CONVERSION GOAL]`, and `[DEVICE FOCUS]` with your actual values (e.g., "home services", "book a free consultation", "mobile-first").

---

## 1. Core Business Objective & User Journey

### Business objective
- **Goal:** Capture high-quality leads for **[BUSINESS TYPE]** with a focus on **[PRIMARY CONVERSION GOAL]** (e.g., contact request, quote, demo booking).
- **Success metrics:** Form completion rate, lead quality (bounce, follow-up conversion), cost per lead.

### User journey (landing → lead submission)
1. **Land** — User arrives via ad, SEO, or social.
2. **Engage** — Hero + value prop + social proof build trust.
3. **Consider** — Testimonials, benefits, and CTAs reduce friction.
4. **Convert** — Lead form (single- or multi-step) with minimal fields.
5. **Confirm** — Thank-you state and optional next step (e.g., calendar, email).

---

## 2. Architecture Overview

### Component hierarchy

```
App
├── Layout (header + main + footer)
│   ├── Nav (mobile-responsive, sticky)
│   └── Main
│       ├── Hero
│       ├── ValueProposition / Benefits
│       ├── LeadCaptureForm (single or multi-step)
│       ├── Testimonials
│       ├── CTA (secondary)
│       └── Footer
└── Providers (LeadContext, Theme, etc.)
```

### State management recommendation

| Approach | When to use |
|----------|-------------|
| **Zustand** | Preferred: minimal boilerplate, good DevTools, easy to persist form draft. |
| **Context API** | Form state + UI (e.g., thank-you screen); fine for small apps. |
| **Redux** | Only if you already use Redux or need complex cross-feature state. |

**Recommendation:** Use **Zustand** for lead/form state and any global UI (e.g., modal, thank-you). Use **React Hook Form** for form state and validation; avoid duplicating form data in global state except for draft persistence or analytics.

### Database / backend

- **Lead storage:** Persist to your backend (REST or serverless). Store: name, email, phone, source, timestamp, optional custom fields.
- **Options:** Firebase Firestore, Supabase, Airtable, or your own API (Node/Go) with PostgreSQL.
- **Security:** Validate and sanitize on the server; use rate limiting and optional CAPTCHA for production.

---

## 3. Essential Components & Features

| Component | Purpose |
|-----------|---------|
| **Hero** | Headline, subheadline, primary CTA (scroll to form or open form). |
| **Lead form** | Single-step (3–5 fields) or multi-step; **[DEVICE FOCUS]** (e.g., mobile-first) layout. |
| **Form validation** | Real-time with clear inline errors; prevent submit until valid. |
| **Testimonials** | 2–4 short quotes + name/role; optional carousel. |
| **CTAs** | Above fold, after benefits, after testimonials; same primary action. |
| **Nav** | Sticky; logo, 2–3 links, primary CTA button; mobile hamburger. |

---

## 4. Technical Implementation

### Recommended libraries

| Need | Library | Why |
|------|---------|-----|
| Forms | **React Hook Form** | Performance (uncontrolled), minimal re-renders, easy validation. |
| Validation | **Zod** | Schema-based, TypeScript-friendly, reusable. |
| Styling | **Tailwind CSS** | Fast iteration, responsive utilities, small bundle. |
| State | **Zustand** | Simple global state (e.g., lead submitted, thank-you). |
| HTTP | **fetch** or **axios** | Submit to your API. |
| Analytics | **Google Analytics 4** or **Plausible** | Events: `form_start`, `form_submit`, `form_error`. |

### Form submission & API

- On submit: validate with Zod, then POST to `POST /api/leads` (or your endpoint).
- Send: `{ name, email, phone?, message?, source: 'website', utm_* }`.
- On success: set global state to “submitted”, show thank-you; optionally track `form_submit` and redirect.
- On error: show toast or inline message; track `form_error`.

### Styling (Tailwind)

- Use a design token file for colors/fonts (e.g., `tailwind.config.js`).
- Mobile-first breakpoints: `sm`, `md`, `lg`.
- Focus states and clear error styles for accessibility.

### Performance

- Code-split route or heavy sections with `React.lazy` + `Suspense`.
- Optimize images (WebP, `loading="lazy"`).
- Keep form and above-the-fold JS minimal; defer analytics.

---

## 5. Conversion Rate Optimization

- **Reduce abandonment:** Fewer fields (name, email, phone optional); progress indicator for multi-step; optional “Save and continue later” (e.g., localStorage draft).
- **Progressive disclosure:** Multi-step: Step 1 = name/email, Step 2 = phone/message or qualifying questions.
- **Analytics:** Track `form_start`, `form_step_*`, `form_submit`, `form_error`; monitor drop-off by step and device.

---

## 6. Code Structure (see `/src` in this repo)

```
src/
├── components/
│   ├── layout/       (Layout, Nav, Footer)
│   ├── hero/         (Hero)
│   ├── form/         (LeadCaptureForm, steps, fields)
│   ├── testimonials/ (Testimonials)
│   └── cta/          (CTA)
├── store/            (Zustand: leadStore)
├── services/         (api/leads)
├── lib/              (validation schemas, constants)
├── hooks/            (useSubmitLead, useAnalytics)
├── App.tsx
└── main.tsx
```

### Environment variables

- `VITE_API_BASE_URL` — backend base URL.
- `VITE_GA_MEASUREMENT_ID` — optional analytics.

---

## 7. Next Steps

1. Replace [BUSINESS TYPE], [PRIMARY CONVERSION GOAL], [DEVICE FOCUS] in copy and config.
2. Point `VITE_API_BASE_URL` to your real API and implement server-side lead storage.
3. Add analytics events and optional CAPTCHA for production.
4. A/B test headline and form length (single- vs multi-step).

The code in `/src` implements this architecture and is ready to customize.
