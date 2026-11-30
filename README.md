# Credenza App 2.0

A professional redesign of Akowe Credenza, the digital credential wallet. Built with HTML, CSS and JavaScript: an animated landing page with a map of Nigeria, plus flows to claim credentials, verify identity, request WAEC results and build resumes.

**Live site:** https://dubemthedsgnr.github.io/Credenza-App-2.0/

## About this build

A front end rebuild of the Credenza web app. It needs no build step and no server code.

## Run it

Open `index.html` through any static server, for example:

```
cd credenza-web
python3 -m http.server 8080
```

Then visit http://localhost:8080. You can also drop the folder onto Netlify, Vercel or GitHub Pages.

## Demo sign in

* Email: demo@credenza.app
* Password: Credenza123!
* Email and OTP codes: 123456 (the WAEC call OTP accepts any 6 digits)

You can also sign up with a new account. Data is saved in the browser's localStorage. "Reset demo data" in the sidebar restores the sample account.

## Files

* `index.html`: the page shell
* `css/styles.css`: the design system: Credenza teal #008081, deep teal #0b2b2b and slate neutrals; Inter; 1px borders with soft shadows; restrained motion
* `js/illustrations.js`: original SVG line illustrations for the website hero, empty states and confirmations
* `js/data.js`: demo account, sample academic directory, plans, WAEC sample result
* `js/institutions.js`: the institution list from the original app
* `js/app.js`: router, every app screen, forms and flows
* `js/landing.js` and `css/landing.css`: the public landing page (dark starfield hero, audience tabs, verification routes, services, security, FAQ)
* `js/nigeria.js`: map data for the 36 states and FCT (from the open DataMaps topojson), plus the featured institutions
* `assets/`: logo, landing images, WAEC and GITEX marks

## Routes

`#home`, `#login`, `#signup`, `#verify-otp`, `#forgot-password`, `#reset-password`, `#terms`, `#privacy`,
`#dashboard`, `#credentials`, `#folder-<id>`, `#cert-<id>`, `#profile`, `#settings`, `#pricing`, `#applications`,
`#claim`, `#claim-results`, `#claim-identity`, `#claim-success`, `#claim-not-found`, `#claim-database-program`, `#claim-name-change-success`,
`#waec`, `#waec-payment`, `#waec-result`, `#waec-request-cert`, `#waec-cert-confirm`, `#waec-certificate` (guest), `#waec-guest-done`,
`#career-profile`, `#career-edit`, `#p` (public profile), `#resumes`, `#resume-<id>`, `#gitex`.

## What is simulated

* **Payments:** a mock Paystack checkout. It takes no money and asks for no card details.
* **Directory search:** NIN checks and WAEC results use the sample data in `js/data.js`.
* **PDF downloads:** these count against the plan limit, but no file is produced. In the live app, the server generates the PDF.

To connect to the real backend, replace the functions in `FORMS` and `ACTIONS` inside `js/app.js` with calls to the Credenza API routes.

## Design notes

* **Tone:** professional and formal. The palette, the type and the copy are written for students, graduates, employers and institutions alike.
* **Layout:** a deep teal sidebar with Workspace and Services sections, and a white top bar with a quick Claim credential action. On phones this becomes a bottom tab bar.
* **Dashboard:** a Profile strength card shows the next recommended step (verify NIN, claim a credential, complete the profile, add a WAEC result). The card hides itself once everything is done.
* **Motion:** limited to short fades, and switched off entirely for visitors who set "reduce motion" in their system settings.

## Map of Nigeria and school logos

The "Find your school" section draws Nigeria state by state. Each featured institution then appears as a badge at its city and links to a central verification hub.

The badges show initials by default. To use a real logo, you need the institution's permission first:

1. Add a square PNG to `assets/schools/`, for example `assets/schools/cu.png`.
2. Set that school's `logo` field in `js/nigeria.js`, for example `"logo":"assets/schools/cu.png"`.

The map then shows the logo inside the badge.

## Logo strip (universities and data protection)

Under the hero, a full-width strip scrolls university crests on one row and data protection badges on the other. Hovering pauses it.

* **University logos:** add the file to `assets/schools/` and set the school's `logo` field in `js/nigeria.js`. The same logo then shows in the strip and on the map.
* **Data protection logos (NDPR, NDPA, NDPC):** add the file to `assets/trust/` and set `logo` on the matching entry in the `TRUST` list in `js/landing.js`. Only show a regulator's mark for a registration or audit that Akowe actually holds.
