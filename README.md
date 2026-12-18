# AI Stack Review (draft)

Hands-on reviews and "X vs Y" comparisons of AI tools for small teams and consultants. Plain HTML, CSS and vanilla JavaScript. No build step, no CDN, no external fonts; the only external script is the Google Analytics tag (G-8XPLF9FZV5).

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
- **Affiliate links.** Buttons use `href="#"` with `data-affiliate="TODO"` and `rel="sponsored nofollow"`. Replace the `href` with the real tracking link once you are approved, and remove the `data-affiliate` attribute.
- **Pricing dates.** Every review shows "Pricing checked on [date]" and a Sources list. Update both whenever you re-check.
- **Style.** Plain, direct English. No em dashes.

## Useful searches

```
grep -rn "TODO-VERIFY" --include=*.html .
grep -rn 'data-affiliate="TODO"' --include=*.html .
grep -rn "AUTHOR_NAME" .
grep -rn 'name="robots"' --include=*.html .
```
