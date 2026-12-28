# salah-site

My personal link page, built with Next.js and Tailwind CSS.

## Run it

Use the Node version in `.nvmrc`, then:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The page lives in `src/app/page.tsx`.

## Check it

```bash
npm run verify
```

This runs lint, type checks, a production build, and smoke tests against that build. CI runs it on every pull request.

## Ship it

```bash
docker build -t salah-site .
docker run --rm -p 3000:3000 salah-site
```

Working rules for coding agents are in [AGENTS.md](AGENTS.md).
