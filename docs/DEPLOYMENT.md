# Git and Vercel demo deployment

## Prerequisites

Node.js 20.9+ (prefer supported LTS), npm, Git. No environment variables required. The source export is portable; it excludes private Sites metadata, .git, node_modules, .next, out and credentials.

## Local

```powershell
npm ci
npm test
npm run typecheck
npm run build
npm run dev
```

Open http://localhost:3000. The Next.js static export goes to out/.

## Push to your own repository

Extract source into your existing folder only after backing up any local changes. If this is a new empty repository:

```powershell
git init
git add .
git commit -m "Initial Shiva's Salon demo"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

If already connected, inspect git status and git remote -v; do not reinitialize or overwrite an existing remote. Commit your changes and push normally.

## Vercel

Import your repository in Vercel → New Project. Select Next.js framework preset, root directory the project containing package.json, install npm ci, build npm run build. Next.js output export is configured in next.config.ts; use framework defaults; if custom static configuration requires output directory, use out. No env vars. Deploy and verify the resulting demo URL and responsive flow. Git commits trigger subsequent deployments. Vercel account/plan eligibility, commercial terms and domain costs depend on your usage; this document is not a claim of free production hosting.
Official docs: https://vercel.com/docs/frameworks/full-stack/nextjs and https://vercel.com/docs/git.
Do not deploy real booking/payment as production until backend, merchant and privacy requirements approved. Keep current ChatGPT private preview audience unchanged.
