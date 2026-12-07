# Dear Guest · Digital Invitations

Animated digital invitations for weddings, homecomings, birthdays and parties in Sri Lanka. Couples get one link to share on WhatsApp, with RSVP, directions, a live countdown and a guest list they can follow.

Live site: [dearguest.lk](https://dearguest.lk)

## Tech stack

| Part        | Tool |
|-------------|------|
| Framework   | [Next.js](https://nextjs.org) (App Router, TypeScript) |
| Styling     | Tailwind CSS |
| Fonts       | Cormorant Garamond + Jost, self-hosted with Fontsource |
| Database    | [Supabase](https://supabase.com) (Postgres) |
| Payments    | [PayHere](https://www.payhere.lk) |
| Hosting     | [Vercel](https://vercel.com) |

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command             | What it does |
|---------------------|--------------|
| `npm run dev`       | Start the dev server |
| `npm run build`     | Production build |
| `npm run lint`      | Check code style |
| `npm run typecheck` | Check TypeScript types |

## Project structure

```
src/
  app/          pages and routes
  components/   UI pieces
  config/       business details (name, WhatsApp, email)
  lib/          database, payments and helpers
supabase/
  migrations/   database tables
```

## Working on the code

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch names, commit messages and the pull request routine.
