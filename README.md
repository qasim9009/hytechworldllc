# HyTechWorldLLC website

A React website, built with Next.js.

## See it on your computer

    npm install
    npm run dev

Then open http://localhost:3000

## Before it goes live

1. `src/content/testimonials.ts`: replace the sample quotes with real ones.
2. `src/content/trade.ts`: check the list of what you buy and sell.

Your phone numbers, email and address are in `src/content/site.ts`, along with an empty space for
opening hours. The round call button at the top dials the first number in the list.

Photos are in `src/images`. To use your own, save it there under the same file name.

## Put it on Vercel

Import this repository at https://vercel.com/new. No settings are needed.

## Contact form

Messages go to the email in `src/content/site.ts`. To switch delivery on:

1. Sign up at https://resend.com with that same email address. Until you verify your own domain
   there, Resend only delivers to the address you signed up with.
2. Create an API key, then add it in Vercel under Settings, Environment Variables, named
   `RESEND_API_KEY`.

Optional: `CONTACT_TO_EMAIL` sends messages to a different inbox, and `CONTACT_FROM_EMAIL` sets a
sender address on your own domain once Resend has verified it.

Without a key, the form tells visitors it didn't send and offers a ready-filled email instead.
