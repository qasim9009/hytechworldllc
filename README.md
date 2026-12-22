# HyTechWorldLLC website

A React website for an electronics recycling company, built with Next.js. It is live at
https://www.hytechworldllc.com

## See it on your computer

    npm install
    npm run dev

Then open http://localhost:3000

## Check with the company

1. `src/content/recycling.ts`: free pickup, data wiping, hard drive destruction, certificates and
   paying for equipment. The services follow what electronics recyclers usually offer, so every line
   has to be true for this company. The lists of what we buy and don't buy come from the company's
   own flyer.
2. `src/content/testimonials.ts`: the quotes are samples. Replace them with real ones. Each can have
   stars (halves too) and the customer's own photo. The homepage has a section for the first three,
   above "How it works". It shows the samples on your own computer, and stays hidden on the live site
   until there is a real one.

## Change things

- Phone number, email, address and opening hours: `src/content/site.ts`.
- The social apps at the bottom of every page: `socials`, in the same file. Paste the address of a
  page between the quotes and its icon becomes a link to it. Until then the icon only shows.
- The banner that rolls past on the homepage: `rolling`, in `src/content/recycling.ts`.
- The green message button on the homepage: `src/components/MessageUs.tsx`. It opens the visitor's
  own messages app, so it needs no service and costs nothing.
- The "Get a cash offer" card: `src/components/Choose.tsx` is its dropdown, with the same nine things
  as `accepted` in `src/content/recycling.ts`, and `src/components/Swap.tsx` the "Me / Also me"
  picture above it.
- Logo: `src/components/Logo.tsx`. It appears in the header and on the flyer. The
  browser tab, the phone icon and the share picture have their own copies, in
  `src/app/icon.svg`, `apple-icon.png` and `opengraph-image.jpg`.
- Hy, the robot who acts out each service: `src/components/mascot`. `Hy.tsx` draws him in his
  poses, `Scene.tsx` the little scenes, `Haul.tsx` him with his arms full on the homepage, and
  `mascot.module.css` moves them. Nothing moves for
  visitors who have asked their phone or computer for less motion, or on paper.
- Photos: `src/images`. To swap one, save the new one there under the same file name.
- Colours: the list at the top of `src/app/globals.css`.

## The flyer

`/flyer` is one letter-size page, laid out like the company's own "Cash for your electronics" flyer,
with Hy pointing at the free pickup. The homepage shows the same flyer, from `src/components/Flyer.tsx`.
Its lists come from the same file as the website's, so it never goes out of date. `/flyer?print=1`
opens the print window by itself.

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
