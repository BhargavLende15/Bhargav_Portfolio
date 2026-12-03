# Portfolio

A personal site for a final-year Computer Science student. The page scrolls as one document: a greeting, then About with your photograph, then the remaining sections. All personal content lives in `data/` so the components stay untouched when you edit your details.

This repository was generated as a working application with placeholder copy, a placeholder photograph, and a placeholder resume. Replace those before you share the site. The sample projects are layout examples, not a record of finished work.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Framer Motion and Lucide
- React Hook Form and Zod
- Resend for contact email

## Requirements

- Node.js 20 or newer
- A Resend account, only if you want the contact form to deliver email

## Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell, copy the example env file with:

```powershell
Copy-Item .env.example .env.local
```

## Edit your content

| What | Where |
| --- | --- |
| Name, about copy, social links, email, resume path | `data/personal.ts` |
| Education timeline | `data/education.ts` |
| Projects carousel | `data/projects.ts` |
| Volunteering | `data/volunteering.ts` |
| Profile photograph | `public/images/profile.svg` (or a JPG/PNG, then update the path) |
| Project images | `public/images/projects/` |
| Resume | `public/resume/resume.pdf` |

If you switch the profile or project art to JPG or PNG, remove `unoptimized` from the matching `next/image` usage so Next.js can optimize those files. SVG placeholders are served directly.

The profile initials in `app/icon.svg` and the Open Graph image follow `data/personal.ts` for the page title. Update the favicon text yourself if you change your initials.

## Environment variables

`.env.example` lists:

```
RESEND_API_KEY=
CONTACT_EMAIL=
NEXT_PUBLIC_SITE_URL=
RESEND_FROM_EMAIL=
```

- `RESEND_API_KEY` is a server secret. Never prefix it with `NEXT_PUBLIC_`.
- `CONTACT_EMAIL` is the inbox that receives form messages.
- `NEXT_PUBLIC_SITE_URL` is the public site URL used for metadata, the sitemap, and robots. Use `http://localhost:3000` locally and your production URL on Vercel.
- `RESEND_FROM_EMAIL` is optional. Example: `Portfolio <hello@yourdomain.com>`.

Leave the real values in `.env.local`. That file is gitignored.

## Resend

Email delivery does not work until a key and inbox are set, and it has not been verified in this project without those credentials.

1. Create an API key in the [Resend dashboard](https://resend.com/api-keys) and set `RESEND_API_KEY`.
2. Set `CONTACT_EMAIL` to the address that should receive messages.
3. Restart `npm run dev` after changing env files.

Without `RESEND_FROM_EMAIL`, the API sends from `Portfolio Contact <onboarding@resend.dev>`. Resend only delivers that test sender to the email address on your Resend account. Use that account email as `CONTACT_EMAIL` while testing.

To write to any inbox, verify a domain in Resend (Domains → add your domain → add the DNS records they show → wait until the domain is verified). Then set:

```
RESEND_FROM_EMAIL=Portfolio <hello@yourdomain.com>
```

The address must use the verified domain. The route sets the visitor address as `replyTo`, and the email body includes the sender name, email, message, and an ISO timestamp.

The form also uses a honeypot field, an in-memory limit of 5 submissions per 10 minutes per IP, and rejects an identical name, email, and message for 10 minutes. The in-memory limits reset when the server process restarts and are not shared across multiple server instances.

`POST /api/contact` responses:

| Status | Meaning |
| --- | --- |
| 200 | Accepted. A filled honeypot also returns 200 and is not emailed. |
| 400 | Zod validation failed. |
| 409 | Duplicate of a recent submission. |
| 429 | Rate limit. |
| 503 | `RESEND_API_KEY` or `CONTACT_EMAIL` is missing or the inbox is not a valid email. |
| 502 / 500 | Resend rejected the message or the request failed. |

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, import that repository.
3. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL`, and `RESEND_FROM_EMAIL` if you use a verified domain. Do not commit those values.
4. Deploy, then submit the contact form on the live URL.

This copy does not claim a production deployment. Confirm the live URL in the Vercel dashboard after the import finishes.

## GitHub

If this folder has no remote yet:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin master
```

Use the branch name `git status` shows if it is not `master`.
