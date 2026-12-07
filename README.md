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

## Database setup (Supabase)

1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run each file in `supabase/migrations/` in number order.
3. Optional: run `supabase/seed.sql` to add a sample invitation.
4. From **Project Settings → API Keys**, copy the project URL and a **secret key** (`sb_secret_...`)
   into `.env.local` as `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (and later into Vercel → Settings →
   Environment Variables). Older projects can use the legacy `service_role` key as `SUPABASE_SERVICE_ROLE_KEY`.

All tables have Row Level Security switched on with no public policies, so the browser can't touch
the data directly. Only our server code, using the secret key, reads and writes it.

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
