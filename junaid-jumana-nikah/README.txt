Junaid & Jumana Zahra - Nikah invitation
========================================

What this is
  A ready website. Plain files only: no server code, no database, nothing to install.

How to put it online
  1. The website lives in the "Junaid&Jumana-nikah" folder (index.html, "assets", "l5e").
     On Vercel the project's Root Directory is this folder, and vercel.json sends
     the bare domain (and the old /junaid-jumana/ link) to /Junaid&Jumana-nikah/.
     Live link: https://junaid.bissolve.com/Junaid&Jumana-nikah/
  2. Suggested address: https://junaid-jumana.bissolve.com
     - Subdomain: point the subdomain to this folder as its root.
     - Or as a folder on the main site: https://bissolve.com/junaid-jumana/
       (keep the "/" at the end of the link).
  3. Open the link on a phone, tap the wax seal, and check the music and pictures load.

Works on any normal web host (cPanel, Netlify, Vercel, Cloudflare Pages, S3, nginx).
It must be served over https (normal for any modern host).

Duas, tracking and Microsoft Clarity
  The dua form, open counts (page opened, seal tapped) and Bissolve / Bisserv
  logo clicks are sent to a Google Sheet, without duplicates per visitor.
  Until the two settings in index.html (search for NK_CONFIG) are filled in,
  nothing is saved. Step-by-step setup: ../google-apps-script/SETUP.md
  Only index.html changes; the other files stay the same.

Do not share the link with guests until the duas are connected.
