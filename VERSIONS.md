# VERSIONS: Abubakar Qureshi Personal Portfolio

## v0.6.0 - 2026-12-22 - Added social preview metadata
- What changed: Added Open Graph and Twitter Card metadata and a 1200 × 630 social preview image.
- Why: Show a branded preview when the portfolio URL is shared.
- How it was checked: Confirmed the image dimensions and verified the production build and generated metadata.

## v0.5.0 - 2026-12-20 - Added an AQ SVG favicon
- What changed: Added a navy and mint AQ favicon at `public/favicon.svg` and referenced it from `index.html`.
- Why: Give the portfolio a branded browser tab icon.
- How it was checked: `npm.cmd run build` passed. Production preview returned HTTP 200 with `image/svg+xml`; the built favicon hash matches the source and `dist/index.html` references it.


## v0.4.1 - 2026-12-20 - Fixed contact form response handling
- What changed: Capture the form reference before awaiting Formspree, reset it only after an OK response, and show separate HTTP and network errors.
- Why: Prevent a successful submission from being reported as a failure when React clears the event's currentTarget.
- How it was checked: `npm.cmd run build` passed. Source checks confirmed the saved form reference, FormData usage, separate HTTP status handling, and success message ordering. No message was submitted.


## v0.4.0 - 2026-12-20 - Configured the contact form endpoint
- What changed: Added the supplied Formspree endpoint to ignored `.env.local`. Kept the form's current fields, POST submission, design, and validation.
- Why: Route visitor messages to the configured Formspree form.
- How it was checked: `npm.cmd run build` passed. The ignored local endpoint setting and the POST, FormData, name, email, and message checks passed. Later verification: a real contact form test succeeded, displayed the success message, and was received in the destination Gmail inbox.


## v0.3.1 - 2026-12-20 - Corrected profile image format and path
- What changed: Changed the hero image to the matching PNG path `public/images/profile.png` with an accessible fallback and added `qabubaker67@gmail.com` as a matching display and mailto link. WhatsApp and Formspree remain in place.
- Why: Show the approved profile image and give visitors a direct public email option.
- How it was checked: `npm.cmd run build` passed. The production preview served `/images/profile.png` with HTTP 200, `image/png`, and a valid PNG signature. SHA-256 matched the pre-rename backup, confirming unchanged bytes.


## v0.2.0 - 2026-12-20 - Added WhatsApp contact links
- What changed: Added an accessible WhatsApp icon and chat button in the contact section, plus a floating bottom-right chat button. Both use the approved public number and a pre-filled greeting. No dependency was added.
- Why: Give visitors a direct mobile-friendly way to start a conversation while retaining email and Formspree options.
- How it was checked: `npm.cmd run build` passed. Source inspection confirmed both WhatsApp controls use the same `wa.me` URL with the encoded greeting, and the existing Formspree endpoint handling remains in place.


## v0.1.0 - 2026-12-20 - Created the initial portfolio site
- What changed: Added a responsive React and TypeScript portfolio, project documentation, and an optional Formspree contact form configuration.
- Why: Present the owner's supplied professional profile in a separate portfolio project.
- How it was checked: `npm.cmd install --offline --no-audit --no-fund` completed and `npm.cmd run build` passed. The local Vite server returned HTTP 200 and served the app HTML. Browser visual inspection and Formspree delivery were not checked because no endpoint or approved public email is configured.
