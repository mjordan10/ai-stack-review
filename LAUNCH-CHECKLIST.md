# Launch checklist (owner only)

Steps only the site owner can do. Claude did none of these.

## 1. Domain and hosting

- [x] Site name chosen: AI Stack Review (Dec 14, 2026).
- [x] (Dec 16) Buy aistackreview.ai, with domain privacy and auto-renew on.
- [ ] GitHub Pages: in the repo, Settings > Pages, deploy from the `main` branch, root folder. `index.html` is already at the root.
- [ ] GitHub Pages on a **private** repo needs a paid GitHub plan. On a free plan, make the repo public first.
- [ ] Add the custom domain in Settings > Pages (this creates a `CNAME` file), set the DNS records at your registrar, and turn on "Enforce HTTPS".

## 2. Content

- [x] (Dec 16) Name set to Michael Jordan. Still to do: bio and contact. Replace every `AUTHOR_NAME` (`grep -rn AUTHOR_NAME .`), add a real bio and contact details on `about.html` and `disclosure.html`.
- [ ] Run the hands-on tests and fill in every "Author's test notes needed" section. Add your own screenshots with alt text.
- [ ] Enter scores only after testing.
- [ ] Resolve every `TODO-VERIFY` (`grep -rn TODO-VERIFY --include=*.html .`).
- [ ] Re-check pricing on each vendor page and update each "Pricing checked on" date.
- [ ] Have at least 6 to 10 finished pieces before applying for ads.

## 3. Affiliate programs

- [ ] Apply to each program (Gamma, ElevenLabs, Beautiful.ai first; see `CONTENT-PIPELINE.md` for program pages). Read each program's terms, especially rules on brand-name keywords, coupon sites and disclosure.
- [ ] Note your approved commission rates. They may differ from the public pages (ElevenLabs showed 22% on its program page but "up to 55%" in a PartnerStack article).
- [ ] Replace `href="#"` with your tracking links and delete `data-affiliate="TODO"` (`grep -rn 'data-affiliate="TODO"' .`). Keep `rel="sponsored nofollow"`.
- [ ] Confirm the disclosure appears above the first affiliate link on every page.

## 4. Go live

- [ ] Remove `<meta name="robots" content="noindex">` from every page (`grep -rn 'name="robots"' --include=*.html .`).
- [ ] Remove the draft banner `<div class="draft-banner">` from every page.
- [x] (Dec 16) Add a `sitemap.xml` and `robots.txt` that points to it.
- [x] (Dec 16) privacy.html added; update it before analytics or ads go on. Add a privacy policy page before adding analytics or ads (both set cookies).

## 5. Measurement

- [ ] Google Search Console: verify the domain (DNS record), submit the sitemap.
- [ ] Google Analytics 4: create a property and add the tag to every page. Add a cookie consent banner if you have visitors from regions that need one.

## 6. Ads

- [ ] Google AdSense: apply once the site has enough original content and the privacy policy is live.
- [ ] Journey by Mediavine: apply once the site reaches **5,000 monthly sessions** and the domain is at least **4 months old**. Check Journey's current requirements before applying.
- [ ] Keep ads clearly labeled and separate from review content.


SEO setup and the content queue are in SEO-PLAN.md.
