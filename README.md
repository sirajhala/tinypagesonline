# Tiny Pages website

The information site for [Tiny Pages](https://tinypagesonline.vercel.app), a calm,
private one-line-a-day journal for Android.

- `/`: the app page (Next.js App Router, Tailwind, fully static)
- `/privacy`: the privacy policy (`public/privacy.html`, generated from the app
  repo's `docs/privacy.md`)

Design tokens and rules are in [DESIGN.md](DESIGN.md). App screenshots in
`public/images/` are web-sized copies of the app repo's `docs/screenshots/`.

```bash
npm install
npm run dev
```

When the app launches, replace the "Coming soon to Google Play" badge in
`src/app/page.tsx` (`ComingSoon`) with the Play Store link.
