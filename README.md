# FITBEGIN - Home Page (Next.js + React)

## Project overview
A responsive recreation of the FITBEGIN fitness club home page: navbar, hero, Top Facilities, About, Services, CTA banner, Trainers, Testimonials, Blog and footer with a newsletter form.

## Technology used
Next.js 14 (App Router), React 18, plain CSS (`app/globals.css`), Poppins via `next/font`.

## Installation
```bash
npm install
```

## Development command
```bash
npm run dev      # http://localhost:3000
```

## Build command
```bash
npm run build
npm start
```

## Deployment (Vercel)
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project**, import the repo.
3. Keep the defaults (Framework: Next.js) and click **Deploy**.

For Netlify, use build command `npm run build` and the Next.js runtime plugin.

## Dependencies
`next`, `react`, `react-dom` (see `package.json`).

## Environment configuration
No environment variables are needed. There is no backend, so there is no API.

## Assumptions
- The reference was a single, low-resolution screenshot, so text content is written to match each section's purpose.
- Photos are replaced by gradient placeholders with emoji.

## Known limitations
- Replace placeholders in `app/page.js` (the `Ph` component) with real images, for example using `next/image` and files in `public/`.
- Newsletter form only shows a success message, it does not send data anywhere.
- Social and "Read more" links point to anchors.
