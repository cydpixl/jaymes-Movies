# Jaymes's Movies — Ready-to-deploy Next.js App

This repository is pre-populated with your TMDB and OMDb API keys (for demo/autofill).
It includes a Next.js frontend with virtualization (react-window) and serverless API routes
wired to Prisma + SQLite for notes & friends.

## Quick start (local)

1. Install
   ```
   npm install
   ```

2. Initialize Prisma + database
   ```
   npx prisma generate
   npx prisma migrate dev --name init
   ```

3. Run
   ```
   npm run dev
   ```

## Deploy to Vercel

- Push this repo to GitHub.
- Import on Vercel and add the environment variables (they are prepopulated in .env for demo).
- Run `npx prisma migrate deploy` on the server / or add migration step.

## Notes
- This is a demo-ready starter. For production, rotate the API keys and secure them in your Vercel dashboard.
