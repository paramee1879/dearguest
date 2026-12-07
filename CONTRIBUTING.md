# How we work on this repo

We use **GitHub Flow**: `main` is always the live website, and every change arrives through a pull request.

## Branch names

| Prefix      | Use for                   | Example                  |
|-------------|---------------------------|--------------------------|
| `feature/`  | New functionality         | `feature/rsvp`           |
| `fix/`      | Bugs                      | `fix/countdown-timezone` |
| `design/`   | UI and styling            | `design/hero-section`    |
| `chore/`    | Setup, packages, config   | `chore/add-supabase`     |
| `docs/`     | Documentation             | `docs/setup-guide`       |

## Every task

```bash
git checkout main && git pull
git checkout -b feature/short-name
# work, then commit in small steps
git add .
git commit -m "feat: what you added"
git push -u origin feature/short-name
gh pr create --fill
```

Then check the Vercel preview on the PR, review **Files changed**, and **Squash and merge**. Delete the branch afterwards.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add template filter by occasion
fix: correct countdown for Sri Lanka time
style: update hero spacing
refactor: move invitation queries to lib/
docs: explain PayHere setup
chore: upgrade Next.js
```
