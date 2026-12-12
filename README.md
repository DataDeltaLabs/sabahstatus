# SabahStatus v0.1.0
Independent Tawau CivicTech prototype. No build tools or external libraries needed.

## Run locally (Windows 11)
Extract the ZIP, then double-click index.html to open it in Edge or Chrome. In VS Code, use File > Open Folder and select the extracted folder. Save changes (Ctrl+S) and refresh the browser (Ctrl+R).

## Features
Search by area, filter utility and status, summary counts (unfiltered), WhatsApp sharing of explicitly labelled fictional examples, and a demonstration report form. The demo form does not transmit or store data. There are no analytics trackers or accounts in this version.

## Deploy preview
Upload the five extracted files (index.html, style.css, app.js, data.js, README.md) to the root of a public GitHub repository called sabahstatus. Do not upload this ZIP or private data. Use GitHub Pages (Settings > Pages > Deploy from a branch > main > /root) or Cloudflare Pages Git integration (framework None, build command exit 0, output directory .). The preview has a noindex directive; it is still publicly accessible.

## Before real launch
1. Create and test a private Google Form and private response Sheet. Set the responder link in data.js reportFormUrl. Do not publish the response Sheet or put credentials in the repository.
2. Add ONLY manually reviewed and approved non-personal incident records to approvedIncidents in data.js, using the same fields as the examples. Include valid official source links where available, timestamp with date/time (MYT), and distinguish official notices from community observations. Update old incidents or mark as unknown; never infer restoration. Keep demo records separate.
3. Set demoMode: false. The site will show only approvedIncidents and disable the demo form. Review all notices, privacy text (update to reflect actual form processing), title, and official links before launch. Remove noindex only when ready for indexing. Verify empty state and real reporting flow. Until these checks, keep this a prototype.
4. Google Sheets synchronization, shared reporting, moderation, analytics, PWA installation, and map are not implemented in v0.1.0.

No claim of official affiliation. Absence of records does not establish normal service. All example data is fictional.
