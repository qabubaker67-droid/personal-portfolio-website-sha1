# MEMORY: Abubakar Qureshi Personal Portfolio

## Decisions and why
- Keep the portfolio in its own folder so the pharmacy application remains isolated.
- Use only owner-supplied experience and project facts.
- Use a hosted Formspree endpoint so no email credentials are shipped in browser code.

## Project status
- The approved hero photo is at `public/images/profile.png`.
- The Formspree endpoint is configured in ignored `.env.local`, and the form handler has been checked for POST submission, response handling, and success-only reset behavior. A real contact form test succeeded: the form displayed its success message, and the message was received in the destination Gmail inbox. Email delivery is verified.

## Traps and gotchas
- Never place pharmacy records or private business information in portfolio assets.
- Do not expose `.env.local` or its endpoint value. Email delivery has been verified by a received test message.
