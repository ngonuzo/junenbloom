# Changelog

All notable changes to the June & Bloom Lifestyle Company website are recorded here.

- **2026-10-23:** Added canonical specification docs (`docs/01-PRD.md`, `docs/02-Implementation-Plan.md`, `docs/03-Architecture.md`) and `DESIGN.md`.
- **2026-10-23:** Completed WP0 audit and initialized full Next.js App Router luxury storefront, interactive ordering flow, charcuterie slot booking, holiday styling inquiry flow, founder admin dashboard, and `/dev/*` design review pages.
- **2026-10-23:** Rebuilt the public site design against `DESIGN.md`: new token layer (brand-only Tailwind palette, type scale, motion), outlined wordmark ampersands taken from Bodoni Moda and Libre Caslon, typographic image placeholders, and a scroll and entrance motion system that respects reduced motion.
- **2026-10-23:** Redesigned every public page (Home, Gifting, product pages, Charcuterie with slot builder, Holiday Styling, three-step inquiry, Order details, order status, Service Area, Our Story, FAQ, Contact, Policies, 404) and the header, mobile menu, quick view drawer and footer with the ivory-to-emerald graduation.
- **2026-10-23:** Fixes: the order tray starts empty and survives a reload; checkout fields are no longer pre-filled; the CASL consent box on the inquiry form is unchecked by default; admin and design-review links removed from public navigation; invented pickup address removed; order status pages now require the private token; delivery orders outside the service area are refused on the server; `--gold-text` darkened to pass WCAG AA.
- **2026-10-23:** Text sharpness: paper grain moved beneath the text, platform font smoothing restored for dark-on-light text, and semi-transparent body text replaced with solid colour tokens.
- **2026-10-23:** First owned photography for The Signature Men's Box: home hero and inset, Gifting tile, product card with hover view, quick view gallery, product page gallery with captions, order summary thumbnail, and social preview image. Products now accept an `images` list.
- **2026-10-24:** Photography for The Gathering Board: Charcuterie page hero, home Charcuterie tile, board card with hover view, quick view and product page. Wide photographs now keep their landscape shape on product pages and in quick view. Board contents and allergens updated to match the photographs.
- **2026-10-24:** Photography for The Signature Women's Box on cards, quick view and its product page; contents, allergens and edition label updated to match the photographs.
- **2026-10-24:** Photography for The Signature Family Box; all three signature boxes now use owned photography.
- **2026-10-24:** Charcuterie imagery shows the whole board: the home tile and board cards use a landscape 3:2 frame. Photos now request a file sized to how large they are actually drawn, fixing soft images where a wide photo filled a narrower frame.
- **2026-10-24:** Holiday Styling page hero now uses a photograph (labelled Sample styling).
- **2026-10-24:** Home Holiday Styling tile uses the living room tree photograph; all three home offering tiles are now photographed.
- **2026-10-24:** Removed the Sample styling label from the living room tree photograph (Holiday Styling hero and home tile).
- **2026-10-24:** Home offering tiles share one 3:2 frame so all three are the same height; the Gifting tile now shows the opened Women's Box, which keeps every piece in frame at that shape.
- **2026-10-24:** Photographs on the Decorating Only and Decorating plus Sourcing option cards.
- **2026-10-24:** Photograph on the Full-Service option card; all Holiday Styling imagery is now photographed.
- **2026-10-24:** Founders' portrait on the home story section (5:4) and Our Story, where it now sits beside the story text at its full 4:5 shape.
- **2026-10-24:** Individual portraits on the two Our Story profiles; the profiles now align side by side.
- **2026-10-24:** The brand ampersand is set into the background of every public page, tone on tone behind the content, with a slow drift on scroll. Fixed a hydration warning in the Service Area zone diagram.
- **2026-10-24:** Photograph for The Intimate Board on its card, quick view and product page.
- **2026-10-24:** Photograph for The Grand Table Board; all three charcuterie boards are now photographed.
- **2026-11-04:** Copy and content updates: header wordmark reads "June & Bloom Lifestyle"; new hero line with a typewriter phrase (set to inspire, considered to the last ribbon, beautifully curated) that respects reduced motion; Shop Boards button beside Shop Gifting; home section headings in capitals; new offering sentences; contact email is now info@juneandbloomlifestyle.com; contact form adds an "Other" topic and an optional phone number; refunds policy now states gift orders are final sale and adds a phone number for styling changes; allergen wording and site description updated.
- **2026-11-04:** Revisions: header wordmark back to "June & Bloom"; hero has three equal sentence-case buttons (Shop gifts, Shop boards, Book holiday styling) on one row from tablet width up; home headings back to sentence case; contact form puts the optional phone number after email, with (optional) beside its label, and marks name and email as required with an asterisk.
- **2026-11-04:** Tighter vertical rhythm: section padding reduced site-wide (about 30 percent less on desktop) and home page inner gaps trimmed. Home story block now reads "Three offerings, one standard, tastefully curated" with the new ten-years line; the italic pull quote is removed.
- **2026-11-05:** Copy and layout round: ribbon mentions gift box and board pickup; header links in capitals; new hero line, typewriter phrases and italic philosophy line; "What we do"; contact headline "A human will answer" and 1-2 business day reply promise site-wide; Service Area delivery days Monday to Saturday (limited Sunday window), new pickup hours and copy, "Peculiar situation?"; Holiday Styling hero, buttons, spacing and option copy updated, prices from $395 / $595 / custom from $995, Full-Service renamed Custom Service, "Take down" wording, "40%" retainer wording; inquiry form gains a month calendar (Sundays and early dates greyed, legend, numbered choices), "Up to 6 ft" height band, "Sourcing budget", outlined detail fields and a body-size confirmation. Seed version 13 refreshes stored banner, pickup hours, zones and styling prices on existing local data.
- **2026-11-05:** Styling refinements: calendar about 20 percent smaller from tablet up; tree height back to "7 to 9 ft"; reservation deadline (November 20 for installs by December 10) in a raised box; "yours to keep" line moved under the options heading; "Decorating plus sourcing" in sentence case; Decorating Only excludes trees over 6 ft; new sourcing budget ranges; pickup described as "always available" everywhere. Seed version 14.
- **2026-11-05:** Hero tagline line removed and philosophy line shortened; reservation box centred with rounded corners; Holiday Styling option photos load immediately and sections sit closer together; footer is solid emerald with no gradient on every page; refund note covers all products and services; policy summaries in bold; "last updated" lines removed; gift and board orders use the same month calendar as the styling inquiry; card preview reads "Your words, in our handwriting." with the name centred; sourcing budget starts at $300.
- **2026-11-05:** "an artisanal board" on the home page; pickup option labelled "Pickup"; added /dev/one-font, a comparison of the home page set entirely in EB Garamond (not linked, not indexed).
- **2026-11-05:** Kept the two-font pairing (Newsreader and Hanken Grotesk); EB Garamond removed from the font settings.
- **2026-11-05:** Board Slots tab in the founders' dashboard (FR-86, T8.8): daily windows with capacity, booking horizon (14 to 60 days), per-window capacity changes, close or reopen a window, and close or reopen a whole date (also stops gift deliveries). Board slots now roll forward automatically, so the calendar never runs out; a closed window can no longer be paid for. Tests added for the rolling-slot rule.
- **2026-11-25:** Orders, inquiries, products, slots and settings are now saved in the Neon Postgres database whenever DATABASE_URL is set (Vercel), and in the local .data file otherwise. Saves are conditional on the version read, and clashing requests are retried, so simultaneous orders keep distinct numbers and stock is never oversold. A new database is seeded with the starting catalogue on first visit. Tests run against an in-memory Postgres.
- **2026-11-25:** Founders' sign-in (FR-80, T8.1): one-time email link (15 minutes, single use, sent via Resend) for the emails in ADMIN_EMAILS, then a signed 14-day session cookie. Middleware protects every /admin page; the store API refuses admin data and admin actions without a session, while orders, inquiries, contact messages and notify-me stay public. Placeholder allow-list removed; Sign out added. Locally without AUTH_SECRET the dashboard stays open.


## 2026-12-03: Phone number and message alerts

- Phone number +1 (647) 449-1500 shown in the footer, on the Contact page and on order pages.
- Contact form messages and styling inquiries now email the founders straight away; replying to the alert answers the sender.

## 2026-11-25: Card payments through Square

- New Pay step at checkout. Card details go into Square's secure form; the server charges the total it calculated itself.
- Stock and time slots are now taken when payment succeeds, not when the form is submitted, so abandoned checkouts hold nothing.
- Square webhook at /api/square/webhook (signature checked) confirms payments the bank finishes later.
- Unpaid checkouts are kept out of the dashboard's orders and revenue.
- Stripe removed; FAQ and policies now name Square.
- Paid orders now email the customer a receipt with their private order link (and Square's card receipt), and email the founders a new-order alert.
- Fixed a brief "Nothing here yet" flash between paying and the thank-you page.
- Customers can order more than one charcuterie board at once. Each board takes one place in the chosen time window, and checkout says how many places are left if they ask for too many.
