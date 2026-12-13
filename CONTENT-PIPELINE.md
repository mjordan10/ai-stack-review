# Content pipeline

How a review goes from idea to published page. Target: **2 pieces a week** (reviews or comparisons).

## The three stages

### 1. Research (Claude)

- Search for the tool's official pricing and feature pages, then open them. Use only the vendor's own pages (pricing page, help center, docs) for prices, plan limits, features and free-plan details.
- Copy `templates/review-template.html` to `reviews/[tool-slug].html` (or `compare/[a]-vs-[b].html`).
- Fill in "What it is", the plans table, the free plan section and the Sources list. Each source gets its URL and the date it was read. Set the "Pricing checked on" line.
- Anything that cannot be confirmed from an official page gets `TODO-VERIFY`. Never guess a price or limit.
- Never write ratings, test results, timings, quotes or screenshots. Those sections stay as owner prompts.
- Check the tool's affiliate program page and record the terms in the candidate list below.

### 2. Test (author)

- Run the three fixed tasks for the category from `how-we-test.html`, three times each, on the plan named in the review.
- Record active time, wait time, credits used and what broke. Take your own screenshots.
- Fill in every `owner-input` section, then score the six criteria. The weighted score calculates itself.
- Resolve every `TODO-VERIFY` on the page: confirm it (logged in, if needed) or delete it.

### 3. Publish (author)

- Re-check pricing on the vendor's page the day you publish and update the "Pricing checked on" date.
- Replace the `href="#"` on affiliate buttons with your tracking link (only once approved by the program).
- Add the page to the cards on `index.html`.
- Before launch the page keeps `noindex`; after launch, remove it per `LAUNCH-CHECKLIST.md`.
- Preview locally (`python3 -m http.server`), check on a phone-sized window, then push.

## Weekly rhythm (2 pieces a week)

| Day | Work |
|---|---|
| Monday | Claude researches the next 2 tools; drafts go in the repo |
| Tuesday to Thursday | Author tests (about 2 to 3 hours per tool, adjust once you have real timings) |
| Friday | Author scores, resolves TODO-VERIFY, re-checks pricing, publishes |

Alternate reviews and comparisons once two tools in the same category are reviewed: every pair of reviews gives you a comparison almost for free.

## Current drafts

| Page | Status |
|---|---|
| reviews/gamma.html | Researched. Plan prices are TODO-VERIFY. Needs testing. |
| reviews/elevenlabs.html | Researched. Needs testing. |
| compare/gamma-vs-beautiful-ai.html | Researched. Gamma prices TODO-VERIFY. Needs testing. |

## Affiliate programs for the current drafts

Rates as shown on the program pages on the date read. Confirm the terms again when you apply; programs change.

| Tool | Terms shown | Program page |
|---|---|---|
| Gamma | "Earn 25% for the customer's first year" | https://market.partnerstack.com/artificial-intelligence/gammaapp |
| ElevenLabs | "Earn 22% commission for the first 12 months of every new referral"; 11% on Business tier customers for 12 months. **Note:** the PartnerStack article below says "up to 55%". The program page itself said 22%. Treat 22% as the planning number until you see your approved terms. | https://market.partnerstack.com/artificial-intelligence/elevenlabsinc |
| Beautiful.ai | "30% commission on Pro plans ($144/year), 15% on Teams plans ($480/user/year)". First year on annual plans; first month only on monthly plans; renewals do not count. **Note:** the $144/year figure does not match the pricing page ($14.50 a month billed annually). | https://market.partnerstack.com/page/beautifulai |

Overview source: https://partnerstack.com/articles/ai-affiliate-programs-2026

## Candidate list: 12 more AI tools with affiliate programs

All program pages were opened on December 13, 2026. Some were served from a cached copy by the fetch tool; the cache date is noted where it was earlier than December 13. Re-check terms before applying.

| # | Tool | What it does | Terms shown on the program page | Program source |
|---|---|---|---|---|
| 1 | Beautiful.ai | AI presentations | 30% of Pro, 15% of Team, first year on annual plans | https://market.partnerstack.com/page/beautifulai |
| 2 | Castmagic | Audio to written content | 30% revenue share for the first 18 months; 90-day cookie | https://market.partnerstack.com/artificial-intelligence/castmagic |
| 3 | Reclaim.ai | AI calendar and scheduling | 40% on workplace-email signups, 25% on personal-email signups, recurring up to a year; 90-day window (cached copy dated Nov 25, 2026) | https://market.partnerstack.com/artificial-intelligence/reclaim |
| 4 | MeetGeek | AI meeting recording and notes | 30% recurring, 12 months unless stated otherwise; 90-day cookie (cached copy dated Nov 25, 2026) | https://market.partnerstack.com/artificial-intelligence/meetgeek |
| 5 | Synthesia | AI video avatars | 25% of net payments on Starter and Creator plans; 60-day cookie; "up to $267" per referral | https://synthesia.io/partners/affiliates |
| 6 | Surfer | AI SEO and content | One-time: 75% of first monthly subscription or 15% of first yearly; 90-day cookie (cached copy dated Dec 9, 2026) | https://market.partnerstack.com/page/surferseo |
| 7 | AdCreative.ai | AI ad creatives | 30% revenue share, "every month, forever" | https://market.partnerstack.com/artificial-intelligence/adcreative |
| 8 | Browse AI | No-code web scraping | 20% while the user stays subscribed | https://market.partnerstack.com/artificial-intelligence/browseai |
| 9 | KrispCall | AI cloud phone system | 30% lifetime on workspace subscriptions (cached copy dated Oct 7, 2026) | https://market.partnerstack.com/artificial-intelligence/krispcall |
| 10 | OmniSEO | AI search visibility | 50% first-year revenue share; plans from $89 a month | https://market.partnerstack.com/artificial-intelligence/omniseo |
| 11 | Lusha | B2B contact data with AI features | Up to 20% for the first year (cached copy dated Oct 31, 2026) | https://market.partnerstack.com/artificial-intelligence/lusha |
| 12 | ClickUp | Project management with AI | Flat fee per signup: $28 tier one countries, $10 tier two, $2.50 tier three | https://market.partnerstack.com/artificial-intelligence/clickup |

Comparison ideas from this list: Surfer vs OmniSEO (both AI search visibility), Gamma vs Beautiful.ai (drafted), and MeetGeek or Synthesia against a rival in their category once one with an affiliate program is found.

Programs checked but left off because the program page showed no terms: MindStudio, Synthflow AI, Databox.
