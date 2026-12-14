# Security

## Reporting a problem

Email **info@vagdevifoods.com** with "Security" in the subject. Please include the page, what
you found and how to reproduce it. We will acknowledge within three working days. Please do not
test against the contact form with real submissions or publish details before we have fixed it.

The same contact is published for automated tools at
[`/.well-known/security.txt`](public/.well-known/security.txt) (RFC 9116). Renew its `Expires`
date each year.

## What the site does to stay safe

The site is static HTML and JavaScript on GitHub Pages: no server code, no database and no
accounts, so the attack surface is small. What remains is covered like this:

- **Content Security Policy.** Every page carries a policy (`scripts/prerender.mjs`) that lets
  it load code and connect only to this site, Google Fonts, the EmailJS API and the Google Maps
  embed. Inline script is allowed only by hash.
- **No secrets in the repository.** `.env` is ignored. The EmailJS values are public by design
  (they ship in the browser bundle) and live as repository variables, not in code.
- **Dependencies.** Dependabot proposes updates monthly. Pull requests fail if a package that
  ships to browsers has a known high or critical vulnerability (`npm audit --omit=dev`).
- **Build pipeline.** GitHub Actions are pinned to full commit SHAs, workflows use the least
  permission they need, and nothing deploys unless `npm run check` passes.
- **Links.** Every link that opens a new tab uses `rel="noopener noreferrer"`; the referrer
  policy sends only the origin to other sites.

## Limits of the host

GitHub Pages cannot send custom response headers. That rules out `Strict-Transport-Security`
preloading, `frame-ancestors` (clickjacking protection) and CSP violation reports. A CDN in
front of the site, such as Cloudflare, could add them.
