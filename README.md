# HyTechWorldLLC website

A React website for an electronics recycling company, built with Next.js. It is live at
https://www.hytechworldllc.com

## See it on your computer

    npm install
    npm run dev

Then open http://localhost:3000

## Check with the company

1. `src/content/recycling.ts`: free pickup, paying for equipment, data destruction, certificates, and
   what they take. It follows what IT recyclers usually offer, so every line has to be true for them.
2. `src/content/testimonials.ts`: the quotes are samples. Replace them with real ones.

## Change things

- Phone numbers, email, address and opening hours: `src/content/site.ts`. The round call button and
  the flyer use the first number in the list.
- Logo: `src/components/Logo.tsx`. It appears in the header and on the flyer. The
  browser tab, the phone icon and the share picture have their own copies, in
  `src/app/icon.svg`, `apple-icon.png` and `opengraph-image.jpg`.
- Photos: `src/images`. To swap one, save the new one there under the same file name.
- Colours: the list at the top of `src/app/globals.css`.

## The flyer

`/flyer` is one letter-size page, made from the same lists as the website, so it never goes out of
date. `/flyer?print=1` opens the print window by itself. The QR code leads to the contact page of the
address in `src/content/site.ts`.

## Put changes online

The site runs on Vercel. No settings are needed beyond the contact form below.

## Contact form

Messages go to the email in `src/content/site.ts`. To switch delivery on:

1. Sign up at https://resend.com with that same email address. Until you verify your own domain
   there, Resend only delivers to the address you signed up with.
2. Create an API key, then add it in Vercel under Settings, Environment Variables, named
   `RESEND_API_KEY`.

Optional: `CONTACT_TO_EMAIL` sends messages to a different inbox, and `CONTACT_FROM_EMAIL` sets a
sender address on your own domain once Resend has verified it.

Without a key, the form tells visitors it didn't send and offers a ready-filled email instead.
