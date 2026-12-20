# APP: Abubakar Qureshi Personal Portfolio

## What it is
A responsive one-page professional portfolio for Abubakar Qureshi, highlighting pharmacy operations, Excel and data management, and learning interests. The hero uses `public/images/profile.png` when that approved photo file is present. Contact includes the public email `qabubaker67@gmail.com`, the configured Formspree form, a WhatsApp chat link with a pre-filled greeting, and a floating WhatsApp button. A real contact form test succeeded: the form displayed its success message, and the message was received in the destination Gmail inbox. Formspree email delivery is verified.

## Where it lives
`C:\Users\Dell\Desktop\AI-Work\personal-portfolio-website`. Not online yet.

## How to run it
1. Open PowerShell in the project folder.
2. Run `npm.cmd install` if dependencies are not installed.
3. `.env.local` contains the configured Formspree endpoint and is ignored by Git. Do not commit or share it.
4. Run `npm.cmd run dev`.
5. Open the local address printed by Vite.

## How to ship it
Not online yet. Recommended target: Cloudflare Pages, using `npm run build` and the `dist` output folder. Connect an isolated portfolio repository only after the owner chooses to publish.

## Version
v0.5.0 - 2026-12-20. Details are in VERSIONS.md.

## Where passwords live
No passwords or private keys belong in this project. The public Formspree endpoint can be stored in ignored `.env.local`. Never add pharmacy records or private business data.
