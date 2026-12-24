# meeting-notes (teaching demo)

A small Next.js web app for PMs: paste meeting notes, see the action items sorted
by owner. Live at https://tik-sargsyan.github.io/meeting-notes/

## Rules
- Spec: read `PRD.md` before any change. Build only its one core feature.
  Respect its NOT building list.
- Never use real customer data. Use only the fake examples in `data/mock.json`.
- No login, no database, no live AI calls.
- Next.js and React only. Ask before you add another package.
- Keep every change small and easy to explain out loud.

## How to run
- Install: `npm install`
- Run: `npm run dev`, then open http://localhost:3000
- Test: `npm test`

## How to publish
- `main` holds the source. `gh-pages` holds the static build that the live site serves.
- A push to `main` does not update the live site. To publish, run `npm run build`,
  then push the contents of `out/` plus an empty `.nojekyll` file to `gh-pages`.
- Publish only with Tigran's yes.
