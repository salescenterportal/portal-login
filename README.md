# Portal sign-in

Face ID / fingerprint (passkey) sign-in page for the Sales Center Portal, served at https://login.salescenterportal.com.

- `index.html`: the page (English + Spanish). Talks to the portal web app (`?pk=1`).
- `ok.txt`: lets the portal know the page is online.
- `CNAME`: custom domain for GitHub Pages.
- `router.js`, `404.html`, `go/`: short links. `salescenterportal.com/<path>` forwards to `login.salescenterportal.com/go/<path>`, which sends people to the portal as `?go=clock` or `?go=itemvariance`. `/merchandising` opens the Merchandising entry screen (`?go=merch`, portal v1516); Face ID sign-in within 10 minutes of it goes back there. `/shoes` goes to the SR Max work shoe store (srmax.com/bimbosebu/storelogin). Portal links with a path (`/exec/clock`) make Google show its own sign-in page, so they are never used.
- `reply/`: answer a Pushover alert (`/reply/#<signed link>`, good for 24 hours). Sends the reply to the portal web app (`?pk=1`, action `prxSay`), which treats it like a text from that person.
- `alert/`: emergency alert page (`salescenterportal.com/alert`). One tap alerts Brian (Volt, Project Rise) or the center leader through the portal web app (`?pk=1`, actions `albGo` and `albSee`).
