# QRex

## What this is
QRex is a deployable user-facing frontend for a Polish QR product aimed at freelancers, JDG, microbusinesses, local services, and small teams.

The v1 scope focuses on:
- public marketing pages,
- SEO/AEO landings,
- Firebase Auth gate,
- protected QR crash course,
- account placeholder,
- waitlist,
- Vercel-ready setup.

## Tech stack
- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Firebase Auth + Firestore
- Vercel deployment target

## Local development
1. Install dependencies with `pnpm install`.
2. Copy `.env.example` to `.env.local` and fill Firebase values.
3. Run `pnpm dev`.
4. Open `http://localhost:3000`.

## Verification
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
- `pnpm smoke`

## Firebase setup
1. Create a Firebase project.
2. Enable Email/Password authentication.
3. Create a service account for Admin SDK access.
4. Fill the public Firebase variables and the Admin SDK variables in `.env.local`.
5. Make sure `SESSION_COOKIE_NAME` matches the cookie used by the server route.

## Environment variables
Required variables are listed in `.env.example`.

Notes:
- `FIREBASE_PRIVATE_KEY` must preserve newlines, usually as escaped `\n`.
- `NEXT_PUBLIC_SITE_URL` should match the deployed domain in production.

## Vercel deployment
1. Import the repo into Vercel.
2. Add all environment variables from `.env.example`.
3. Build command: `pnpm build`.
4. Output is the default Next.js build.

## Routes
Public:
- `/`
- `/kod-qr`
- `/generator-kodow-qr`
- `/darmowy-generator-kodow-qr`
- `/poradnik`
- `/waitlist`
- `/dla-kogo`
- `/funkcje`
- `/dynamiczny-kod-qr`
- `/statyczny-vs-dynamiczny-kod-qr`
- `/privacy`
- `/terms`

Auth:
- `/login`
- `/register`
- `/account`

Protected:
- `/poradnik/qr-crash-course`

API:
- `/api/auth/session`
- `/api/waitlist`

## Auth flow
- Client Firebase SDK handles email/password login and registration.
- On success, the client posts the ID token to `/api/auth/session`.
- The server verifies the ID token with Firebase Admin and sets an HTTP-only session cookie.
- Protected pages verify the cookie server-side and redirect unauthenticated users to `/login`.

## Content structure
- `docs/rozpoznanie-i-wytyczne-v1.md` is the positioning and research source.
- `content/qr-crash-course.md` is the protected course source.
- Public SEO copy is written directly in the route components and uses natural Polish language.

## SEO and AEO strategy
- The site covers informational, transactional, and comparison intent.
- Headlines, answer boxes, metadata, FAQ blocks, and internal links are structured for fast human reading and AI search summaries.
- The copy intentionally avoids pretending the QR generator is already shipped.
- Supported phrases in v1 include:
  - `kod qr`
  - `generator kodów qr`
  - `generator kodu qr`
  - `kod qr generator`
  - `generator kodów qr za darmo`
  - `darmowy generator kodów qr`
  - `generator kodów kreskowych`
  - `canva generator qr`

## Design references
- Final UI direction: clean, technical, calm, and Vercel-inspired.
- The implementation avoids loud startup gradients and keeps strong typography, borders, whitespace, and soft accents.
- The referenced `treefarmstudio/odyssey-theme` repo was not relied on in the build; the fallback direction is used consistently.

## Product positioning
- QRex is a system for offline-to-online measurement, not a generic QR image generator.
- The main promise is durable QR behavior, editable destinations, and understandable stats for small business owners.

## Known limitations
- The QR generator itself is not shipped yet.
- The account area is a placeholder for future SaaS features.
- There is no payment flow yet.
- Advanced analytics, custom domains, and CSV export are planned for a later stage.

## Next steps
- Ship QR creation and dynamic redirects.
- Add campaign records and short links.
- Add exports and basic analytics.
- Finalize legal review before public launch.
