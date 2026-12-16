# AI Stack Review SEO plan

Goal from the growth plan: 100 reviews, 40,000 monthly visits and 10,000 newsletter readers by the end of 2027 (gate 1). Reviews earn the traffic; Verified Vendor Profiles turn it into revenue.

Search volumes below are not checked yet. Check them in Search Console once the site has impressions, and re-rank this list each quarter.

## Done in the repo (Dec 16, 2026)
- Canonical tag, Open Graph and X share cards, and a share image on every page.
- Structured data: Organization, WebSite, WebPage and breadcrumbs everywhere; Article (author Michael Jordan) on reviews and comparisons. Review stars (Review schema) are left off until a review has real scores from hands-on tests.
- sitemap.xml, robots.txt (templates and tools blocked), llms.txt, privacy.html and 404.html.
- IndexNow: `.github/workflows/indexnow.yml` pings Bing and others after every Pages deploy, and skips pages that still have a noindex tag.

## Before indexing (go-live switch)
1. Michael's hands-on test notes, scores and screenshots in the Gamma and ElevenLabs reviews. The pages call themselves hands-on reviews, so they shouldn't be indexed with "not yet tested" on them.
2. Resolve each TODO-VERIFY and recheck Gamma's prices.
3. Remove the noindex tag and draft banner from every finished page. Unfinished reviews keep noindex, and the IndexNow job skips them.
4. Search Console Domain property for aistackreview.ai (DNS TXT record in Porkbun), submit the sitemap.
5. Bing Webmaster Tools: import from Search Console. Bing matters more here, since ChatGPT search draws on Bing's index.
6. GA4 through Google Tag Manager, as on whewbiks.com. Update privacy.html first.

## Page types and rules
- **Review** ("[Tool] review"): only after a hands-on test. Verdict first, then who it's for, pricing (with the date checked), tests, limits.
- **Pricing explainer** ("[Tool] pricing: plans and credits explained"): can be written from the vendor's own pages without a test, labeled as based on published information, with the date checked. High buying intent and fast to produce.
- **Comparison** ("[Tool A] vs [Tool B]"): only between tools that both have hands-on tests.
- **Alternatives** ("[Tool] alternatives"): lists tested tools first; untested ones are labeled.
- Disclosure above the first affiliate link on every page. Paid vendor profiles never touch a score.

## Content queue (first 12, in order)
| # | Page | Type |
|---|------|------|
| 1 | Gamma pricing explained | pricing explainer |
| 2 | ElevenLabs pricing and credits explained | pricing explainer |
| 3 | Beautiful.ai review | review (needs test) |
| 4 | Gamma alternatives for client decks | alternatives |
| 5 | ElevenLabs commercial rights: what each plan allows | explainer |
| 6 | Descript review | review (needs test) |
| 7 | Best AI presentation tools for consultants | roundup |
| 8 | Best AI voice generators for small teams | roundup |
| 9 | Otter vs Fireflies for client meetings | comparison (needs tests) |
| 10 | Notion AI review for small teams | review (needs test) |
| 11 | HeyGen vs Synthesia for training videos | comparison (needs tests) |
| 12 | AI tool stack for a solo consultant (what I pay for) | first-person roundup |

The growth plan budgets about 2 hours a week of testing for 2 reviews a week; pricing explainers fill the weeks in between.

## Earning links
- A weekly "what I tested this week" newsletter built from the test notes.
- Free "claim your profile" for vendors from Q3 2027, which also brings vendor links back to their profile pages.

## Measurement (checked quarterly against the growth plan's gates)
- Search Console and Bing clicks by review.
- GA4: affiliate clicks, newsletter signups and vendor profile claims.
