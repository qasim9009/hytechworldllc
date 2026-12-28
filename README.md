# HyTechWorldLLC website

A React website for an electronics recycling company, built with Next.js. It is live at
https://www.hytechworldllc.com

## See it on your computer

    npm install
    npm run dev

Then open http://localhost:3000

## Check with the company

`src/content/recycling.ts`: free pickup, data wiping, hard drive destruction, certificates and paying
for equipment. The services follow what electronics recyclers usually offer, so every line has to be
true for this company. The lists of what we buy and don't buy come from the company's own flyer.

## Change things

- Testimonials: in the admin app, below. `src/content/testimonials.ts` only shows as long as that app
  isn't connected.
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

The site runs on Vercel. The only settings it needs are the ones for the admin app and the contact
form, below.

## Google

- `google` in `src/content/site.ts` holds two codes, both public: the ID in the code Google Analytics
  gives you (it starts with `GTM-`), and the code from Search Console's "HTML tag". An empty one
  switches that part off. Search Console keeps looking for its code, so leave it in after the site is
  verified.
- Only visits to the live address are counted, not those to a copy on a computer or on Vercel. What
  Analytics counts by itself, such as page views and scrolling, is set in Analytics.
- What Analytics counts as getting in touch: `generate_lead` (a message sent through the contact
  form), `call_click`, `text_click` and `email_click`. See `src/lib/track.ts`. Never send it a name,
  email address, phone number or message. The admin app isn't counted.
- Leave "User-provided data collection" off in Analytics. It would send Google the email addresses and
  phone numbers people fill in, and the privacy page says we don't.
- The company's details for search engines are in `src/components/CompanyData.tsx`. They come from
  `site.ts` and the services, so they change along. The sitemap is at `/sitemap.xml`.
- `/privacy` says what the website does with people's details, and Google asks for it. Its part about
  Analytics shows as soon as Analytics has its ID. Change the page when the website changes.

## The admin app

https://www.hytechworldllc.com/admin is for the company itself. It holds every message sent through
the contact form, counts the people who tap Call or Text on the website, and tells the admin's phone
about each new one. It is also where testimonials are added, rated, given photos, hidden and removed.
It runs on the free plan of Supabase.

To connect it:

1. Make a project at https://supabase.com, in the region East US (North Virginia), next to where
   Vercel runs the site.
2. There, under Authentication, Users, choose Add user, Create new user: the admin's email and a
   password. It has to be the only account there.
3. In the SQL Editor, paste `supabase/setup.sql` and run it. That account is now the admin's. The
   editor warns about a destructive operation, because the file replaces its own rules. Running it
   again does no harm, and is needed whenever that file has changed.
4. In Vercel, under Settings, Environment Variables, add `SUPABASE_URL`, `SUPABASE_ANON_KEY` and
   `SUPABASE_SERVICE_ROLE_KEY`. All three are in Supabase under Project Settings, and its newer
   publishable and secret keys work just as well. Then deploy again. For your own computer they go in
   `.env.local`. The last one opens everything, so it never belongs in the code, on GitHub or in a
   message.
5. On an iPhone with iOS 16.4 or newer, open the address above in Safari, tap Share, then Add to Home
   Screen. Open the app from there, sign in and turn on alerts.

Good to know:

- The pages are in `src/app/admin`, the database in `src/lib/supabase.ts`, the alerts in
  `src/lib/alerts.ts`, and the part that stays on the phone is `public/admin-sw.js`.
- Only the account from step 2 gets in. The database checks that by itself too.
- Calls & texts counts every tap on a call or text button of the live website, once a day for each
  person. The call or text itself goes from phone to phone, so the website can't tell who it was or
  whether it was really made. The area is what Vercel says about their internet address, which isn't
  saved. See `src/lib/taps.ts`.
- A free Supabase project goes to sleep after a week without use. The website looks in it once an hour
  as long as it has visitors, which keeps it awake.

## Contact form

Once the admin app is connected, every message is saved there. To get them by email too, at the
address in `src/content/site.ts`:

1. Sign up at https://resend.com with that same email address. Until you verify your own domain
   there, Resend only delivers to the address you signed up with.
2. Create an API key, then add it in Vercel under Settings, Environment Variables, named
   `RESEND_API_KEY`.

Optional: `CONTACT_TO_EMAIL` sends messages to a different inbox, and `CONTACT_FROM_EMAIL` sets a
sender address on your own domain once Resend has verified it.

When a message can be neither saved nor emailed, the form says that it didn't send and offers a
ready-filled email instead.
