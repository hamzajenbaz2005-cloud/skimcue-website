# skimcue-website

The official website for **SkimCue – Video Player Controls**, a Chrome
extension that adds a player bar to Instagram's desktop videos.

Plain HTML, CSS and JavaScript, served by GitHub Pages. No framework, no
build step for the pages themselves, no package manager, no external fonts,
no analytics, no cookies and no third-party requests of any kind — every byte
a visitor loads comes from this repository.

## What is here

| | |
| --- | --- |
| `index.html` | home page, English |
| `de.html` | home page, German |
| `legal/*.html` | the eight legal pages, generated |
| `legal/src/*.md` | the legal documents in Markdown, the source of truth here |
| `assets/site.css` | one stylesheet, the extension's own design tokens |
| `assets/site.js` | about twenty lines: a menu button and the year |
| `assets/icon*.png` | the product icon |
| `tools/build-legal.js` | turns the Markdown into the legal pages |
| `tools/hardbreaks.js` | marks the address blocks with Markdown hard breaks |

## Regenerating the legal pages

```
node tools/build-legal.js
```

Edit the Markdown in `legal/src/`, never the generated HTML in `legal/`. The
generator needs nothing but Node; it understands only the Markdown those
documents use.

## Status

The extension **has not been published yet**. The site says so in a banner on
every page, both buttons that would lead to a purchase are disabled, and the
legal pages carry a notice that the documents are not yet in force.

One point in the privacy policy is still open and marked `[Noch offen]` /
`[Still open]`: ExtensionPay publishes no privacy policy, terms or imprint, so
the safeguard covering the transfer of an email address to it could not be
evidenced. The Stripe and Google transfers were confirmed from those
providers' own pages and are now named in the policy.

`node tools/check-links.js` walks every page and checks that no reference is
root-relative, missing or wrong in its case — a project Pages site is served
from a subdirectory on a case-sensitive host, and all three would break it.

## Not here

No extension source code, no keys, no credentials, no account identifiers.
The only files shared with the extension's own repository are the product
icon and the legal documents, both of which are meant to be public.
