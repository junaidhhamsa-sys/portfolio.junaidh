# Junaidh Hamsa | AI/ML Engineer & Software Engineer

A monochrome portfolio built with the Next.js App Router, React, TypeScript, Tailwind CSS, Motion, Lucide and Simple Icons.

## Run locally

Use Node.js 22 or 24 LTS. From the portfolio directory:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` and then `npm run typecheck` to verify the production build and types. To preview the production server, run `npm start`. The earlier static prototype in `dist/` is not used or served by Next.js.

## Edit content

| Content | Location |
| --- | --- |
| Profile, education, experiences, certifications, navigation | `data/profile.ts` |
| Projects, topic tags, repository and demo URLs | `data/projects.ts` |
| Skills | `data/skills.ts` |
| Design tokens and breakpoints | `app/globals.css` |
| Portrait and downloadable résumé | `public/images/profile.webp`, `public/resume.pdf` |

The résumé is a one-page summary of information provided for the portfolio. Replace the file with your preferred verified résumé at the same path. Project art illustrates the supplied project descriptions. It is not a screenshot of the respective applications.

## Set up contact delivery

The **Send Message** button on the contact form stays **disabled** (`Email delivery requires configuration.`) until the required Resend delivery environment variables are configured.

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (with a verified sender domain), and `CONTACT_TO_EMAIL`.
3. Optionally set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_GITHUB_URL` to override the configured defaults in `data/profile.ts`.
4. Restart the local dev server or rebuild the production deployment. Once configured, the **Send Message** button enables automatically and confirms provider acceptance only after a successful API response.

The backend calls the [Resend send-email endpoint](https://resend.com/docs/api-reference/emails/send-email) and does not store submissions. Before exposing the form publicly, configure rate limiting for POST requests to `/api/contact` at your hosting edge and send a test to your own inbox.

## Deploy on Vercel

Import your repository using the Next.js framework preset and select the directory containing this README and the package manifest as the root. Add the variables in the Vercel project settings before deploying. Set `SITE_URL` to the final HTTPS origin to enable canonical site metadata, absolute sharing URLs, and sitemap entries. Set the public contact URLs and email delivery variables for the environments where they should be active. Do not commit `.env.local` or set a public prefix on the provider credentials.

See [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs). For tested viewports, screenshots (`docs/screenshots/`), and implementation differences, see the [visual QA report](docs/visual-review.md).
