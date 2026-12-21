# MindHarbor — Mental Health Therapy Platform

Original fictional brand: a therapy practice in Dhanmondi, Dhaka, with secure video
sessions across Bangladesh. Prices in ৳. Static HTML/CSS/JS, GitHub Pages compatible.
Shared `style.css` + `app.js`; header/footer injected; each page is a thin shell with
`data-page` routing into `app.js`.

## Pages
index, services, service.html?id=, therapists, therapist.html?id=, match (therapist
matcher quiz), book (4-step booking), selfcheck (mood + anxiety questionnaires),
pricing (packs, sliding-scale calculator), groups (enrolment), journal,
article.html?id=, reviews (publish your own), about, contact, faq, policies,
login, signup, forgot, dashboard, checkout.

## Working systems (all localStorage, prefix `mh_`)
- Auth: signup/login/logout/forgot with in-page verification code. Passwords stored
  only as salted SHA-256 hashes (crypto.subtle), never plain text, never sent anywhere.
- 18 services with search, category filter, sort, favourites, detail pages.
- 9 therapists with specialty/language/format/fee filters, sort, profiles.
- Matcher: 6 questions → top 3 therapists with reasons and next openings.
- Booking: service → therapist → format → next-14-days dates + deterministic
  occupancy slots (conflict-aware vs own bookings) → details → reference.
  Dashboard cancel/reschedule.
- Self-check: mood (9 items) + anxiety (7 items), score bands, non-diagnostic
  guidance, history saved; crisis panel (call 999, nearest hospital emergency,
  trusted person) on highest band or self-harm item. No invented helpline numbers.
- Guided breathing widget (4-4-6, animated circle, cycle counter) on home + self-check.
- Pricing: packs/monthly plan, sliding-scale calculator, cart + promo codes
  (HARBOR10, FIRSTSTEP, STUDENT15), checkout with order confirmation.
- Groups: 6 groups, seats left, enrol/leave. Journal: 8 articles, filter/search,
  reader, bookmarks. Reviews: filterable + publish your own.
- Dashboard: upcoming/past bookings, mood journal (1–10, note, streak, 14-day
  chart), self-check history, saved items, orders, enrolments, messages, profile edit.
- Crisis notice strip + footer panel on every page. Dark/light theme persisted.
  Sticky mobile Book/Call bar. Fully phone-responsive.

## Images
14 free-license Pexels photographs in `images/`; sources and license in
`images/SOURCES.md`. No hotlinking.

## Contact (fictional, consistent site-wide)
Hotline 09612-345678 · Mobile +880 1712-345678 · care@mindharbor.com.bd ·
House 12, Road 5, Dhanmondi, Dhaka 1205.
