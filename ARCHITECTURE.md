# ARCHITECTURE: Abubakar Qureshi Personal Portfolio

## Overview
A single-page React and TypeScript site built with Vite. `App.tsx` contains the portfolio sections and a small Formspree contact form. Styling is in one responsive stylesheet. The Formspree endpoint is read from the Vite `VITE_FORMSPREE_ENDPOINT` environment variable. WhatsApp links use the approved public number and a URL-encoded greeting.

## Files and folders
- `src/main.tsx` mounts the React application.
- `src/App.tsx` defines navigation, hero, about, skills, experience, project, contact, and footer content.
- `src/styles.css` defines page styling, responsive layout, and reduced-motion behavior.
- `src/vite-env.d.ts` types the frontend environment variable.
- `public/images/profile.png` is the hero profile photo path. If loading fails, the hero falls back to initials and a short setup note.
- `index.html` defines page metadata, the SVG favicon reference, and application mount point.
- `public/favicon.svg` is the navy and mint AQ favicon.
- `.env.example` documents the optional public Formspree endpoint variable.

## Tools and services used
React, React DOM, TypeScript, Vite, Formspree (endpoint configured locally; real email delivery verified by a received test message), WhatsApp click-to-chat (public link), Cloudflare Pages (recommended; not connected).

## Important details
- The local Formspree endpoint is configured in ignored `.env.local`. Do not expose or commit that file. A real contact form test succeeded, and the message was received in the destination Gmail inbox.
- Do not include real pharmacy data, identifying customers, account credentials, or invented project results.
- The approved email is displayed as a `mailto:` link. The Formspree endpoint is configured in ignored `.env.local`; the form posts its fields and handles successful and unsuccessful HTTP responses. A real contact form test succeeded, and its message was received in the destination Gmail inbox.

## Retired
None.
