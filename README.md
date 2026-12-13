# Portal sign-in

Face ID / fingerprint (passkey) sign-in page for the Sales Center Portal, served at https://login.salescenterportal.com.

- `index.html`: the page (English + Spanish). Talks to the portal web app (`?pk=1`).
- `ok.txt`: lets the portal know the page is online.
- `CNAME`: custom domain for GitHub Pages.
- `router.js`, `404.html`, `go/`: short links. `salescenterportal.com/<path>` forwards to `login.salescenterportal.com/go/<path>`, which sends people to the portal as `?go=clock`, `?go=itemvariance` or `?qra=<id>` (QR sign-in). Portal links with a path (`/exec/clock`) make Google show its own sign-in page, so they are never used.
