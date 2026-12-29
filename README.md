# AI Stack Review (draft)

Hands-on reviews and "X vs Y" comparisons of AI tools for small teams and consultants. Plain HTML, CSS and vanilla JavaScript. No build step, no CDN, no external fonts; the only external script is Google Tag Manager (GTM-TNQBN2FD), which loads Google Analytics (G-8XPLF9FZV5). See Analytics below.

This is a **draft**. Every page carries `<meta name="robots" content="noindex">` and a visible draft banner. See `LAUNCH-CHECKLIST.md` before publishing.

## Layout

```
index.html                         Home: latest reviews and comparisons
how-we-test.html                   Test method: tasks, timing, weighted rubric
disclosure.html                    Affiliate disclosure in plain words
about.html                         About page (AUTHOR_NAME placeholder)
reviews/gamma.html                 Draft review
reviews/elevenlabs.html            Draft review
compare/gamma-vs-beautiful-ai.html Draft comparison
templates/review-template.html     Copy this to start a new review
assets/css/style.css               All styles (light and dark mode)
assets/js/main.js                  Mobile menu and the weighted score calculator
.nojekyll                          Tells GitHub Pages to serve files as they are
README.md, CONTENT-PIPELINE.md, LAUNCH-CHECKLIST.md
```

## Preview locally

From the repo root:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Stop the server with Ctrl+C.

## Conventions

- **Owner sections.** Anything only the author can supply from hands-on testing sits in `<section class="owner-input">` with the visible label "Author's test notes needed". Fill these in, then remove the label and the dashed box styling by changing the class (or delete the prompts).
- **Scores.** In each scorecard, put a number from 1 to 10 in each `td.score`. The weighted total appears only when every row has a score. Weights live in the `data-weight` attribute and match `how-we-test.html`.
- **TODO-VERIFY.** Marks a fact that could not be confirmed from an official source. Search the repo for `TODO-VERIFY` before launch; each one must be verified or removed.
- **Affiliate links.** Until a program approves the site, a vendor's buttons go to its own site with `data-affiliate="pending"` and `rel="nofollow"`. Once approved, the button gets the program's tracking link, `data-affiliate="<program>"` (sent to GA4 as `affiliate_program`) and `rel="sponsored nofollow noopener"`. Change the English page, the post in `blog-src/posts/`, and the same string in every `i18n/<lang>.json` (re-keyed with `idFor` from `tools/i18n.mjs`, or the translated pages drop out), then run `node tools/build-blog.mjs`.
- **Live programs.** Gamma (PartnerStack, 25% first year): `https://try.gamma.app/yf3omnd41mza`, `data-affiliate="gamma"`, since Dec 28, 2026. tl;dv (Cello referral, 20% of revenue up to $100 per referral): `https://tldv.cello.so/0uJYaOMtkDi`, `data-affiliate="tldv"`, since Dec 29, 2026 (link lives in the tl;dv app under the Gmail login, "Earn $100" button). Fliki (Rewardful, 30% for 12 months): `https://fliki.ai/?via=michael-jordan`, `data-affiliate="fliki"`, since Dec 29, 2026 (affiliate account under the Ondas address). Fireflies (FirstPromoter, 10% to 30% for 12 months): `https://fireflies.ai/?fpr=michael-6f8119`, `data-affiliate="fireflies"`, since Dec 29, 2026 (affiliate account under the Ondas address). All other vendors still `pending`.
- **Pricing dates.** Every review shows "Pricing checked on [date]" and a Sources list. Update both whenever you re-check.
- **Style.** Plain, direct English. No em dashes.

## Useful searches

```
grep -rn "TODO-VERIFY" --include=*.html .
grep -rn 'data-affiliate="TODO"' --include=*.html .
grep -rn "AUTHOR_NAME" .
grep -rn 'name="robots"' --include=*.html .
```

## Analytics

Every page's head pushes the page facts (`site_name`, `page_type`, `content_group`, `page_language`, and `calculator_name` on calculators) to the dataLayer and loads Google Tag Manager container GTM-TNQBN2FD (GTM account "Whewbiks"). The container's Google tag sends to GA4 G-8XPLF9FZV5; consent defaults (ads off everywhere, analytics off in the EU/UK/CH until they agree) are set before GTM loads. Every custom event carries the page facts, so event reports can be split by `page_type`. GA4's automatic `page_view` arrives without them (tested Dec 22, 2026), so split page views by page path. `?notrack=1` turns tracking off for a browser (`?notrack=0` turns it back on), and automated browsers (`navigator.webdriver`) are never counted.

`assets/js/analytics.js` (same file on Vesting Math, STEM Gift Lab and AI Stack Review; change all three together) pushes these events: `affiliate_click` (store or partner link: `affiliate_program`, `product_name`, `link_domain`, `link_location`), `outbound_click`, `internal_link_click`, `generate_lead` (Kit signup form sent), `sign_up` (confirmed page), `signup_view`, `product_view`, `calculator_start`, `calculator_result`, `scroll_depth` (25/50/75/90), `article_complete` and `faq_open`. It never sends what a visitor types. `product_name` comes from, in order: the `PRODUCTS` list of known link addresses at the top of `productName()` (checked first on AI Stack Review, where each site is one tool), `data-product`, a hidden "for X" label, the heading of the link's `article.product` card, the `PRODUCTS` list, "Try X" style wording, then the link text. It never uses a section heading such as "Verdict" or "Short answer". Add each new affiliate program's address to `PRODUCTS`; `tools/i18n.mjs` reads the same list.

Key events in GA4: `affiliate_click`, `generate_lead`, `sign_up` (and `calculator_result` on Vesting Math).

New page: copy the head tag block from an existing page and set its `page_type`, and keep `<script src="/assets/js/analytics.js" defer></script>` before `</body>`.

New event or parameter: add it to `EVENTS`/`KEYS` in the analytics file, run `node tools/make-gtm-container.cjs aistackreview.ai G-8XPLF9FZV5 assets/js/analytics.js tools/gtm-container.json`, then in Tag Manager use Admin > Import container (Merge) and publish.


## Blog
Posts live in `blog-src/posts/<slug>.html` (JSON front matter, then the body). Run `node tools/build-blog.mjs` after adding or editing one: it writes `/blog/<slug>.html`, the `/blog/` index, `/blog/feed.xml` and the blog entries in `sitemap.xml`, and fails without writing anything if a post breaks a rule (see the top of `tools/build-blog.mjs`). Then run `node tools/site-check.mjs`. `tools/build-blog.mjs` is the same file on Vesting Math, STEM Gift Lab and AI Stack Review; edit all three together.
- Tracking: every blog page copies this site's GTM block with `page_type` `blog_post` (or `blog_index`) and `content_group` `blog`, and loads the shared analytics file. Clicks on the post's call-to-action boxes report `link_location` `blog_cta`, related-post links `related_posts`.
- One target query per post (`keyword`); the build refuses two posts with the same one. Each post links to at least one money page and carries two call-to-action boxes.

## IndexNow (Bing, Copilot, DuckDuckGo, Yandex and others)
New and changed pages are sent to IndexNow automatically. There is nothing to run by hand after a publish.
- `.github/workflows/indexnow.yml` runs after every successful GitHub Pages deploy (about a minute after a push to `main`). It runs `node tools/indexnow-ping.mjs --since <sha of the previous deploy>`, which sends every page listed in `sitemap.xml` whose file changed in that push. Pages with a noindex tag are never sent.
- The key file is `/1771f97d50db00a946e4cc653e3ede15.txt` at the site root. Keep it there: IndexNow checks it on every submission. If it changes, every page is resent.
- Check a publish: Actions > IndexNow ping > the newest run should end with `IndexNow answered 200 OK` (202 is also fine). `0 indexable page(s)` means nothing in the sitemap changed.
- Resend everything: Actions > IndexNow ping > Run workflow, tick "all". Or locally: `node tools/indexnow-ping.mjs --all` (add `--dry-run` to see the list without sending).
- `tools/indexnow-ping.mjs` and the workflow are the same files on Vesting Math, STEM Gift Lab and AI Stack Review; edit all three together.

## Languages

The site is published in English plus 10 languages, the same list as whewbiks.com with German added: Chinese (`/zh/`, hreflang `zh-Hans`), Hindi (`/hi/`), Spanish (`/es/`), Arabic (`/ar/`, right to left), French (`/fr/`), Bengali (`/bn/`), Portuguese (`/pt/`, Brazilian), Russian (`/ru/`), Indonesian (`/id/`) and German (`/de/`). Each translated page has the English page's path under its language folder.

English pages at the root are the source. `tools/i18n.mjs` (same file on all three sites) does the rest:

- `node tools/i18n.mjs extract` writes `i18n/strings.json`, every piece of English on the pages and in the scripts, by id.
- Translations live in `i18n/<lang>.json` as `{"<id>": {"en": "<English it was made from>", "t": "<translation>"}}`.
- `node tools/i18n.mjs status` shows which pages are fully translated in each language.
- `node tools/i18n.mjs build` writes the `/<lang>/` folders (never edit them by hand), the hreflang links and language switcher on every page, the language alternates in `sitemap.xml` and the "Other languages" block in `llms.txt`. `tools/build-blog.mjs` runs it at the end, so the daily post needs no extra step.

A page is built in a language only when all of its text has a translation made from the current English, so editing an English page takes it out of the other languages (their links fall back to English) until its new text is translated: run extract, translate the new ids, then build. Blog pages are the exception: they're built when most of their text is translated, and a new post's entry stays in English and links to the English post.

Analytics: every page pushes `page_language` (`en`, `de`, `zh-Hans`...) with the other page facts, so every GA4 event can be split by language (custom dimension "Page language"). Page views split by the `/<lang>/` path prefix. Clicks in the switcher report `internal_link_click` with `link_location` `language_switcher`. Affiliate links on translated pages carry `data-product` with the English product name, so `product_name` is the same in every language. Calculator and score text that scripts write goes through `t()` and `window.I18N_STRINGS`.
