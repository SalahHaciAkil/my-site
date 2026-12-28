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
npx playwright install chromium   # once per machine
npm run verify
```

This runs lint, type checks, a production build, and real-browser checks against that build. CI runs it on every pull request.

The browser checks save screenshots and videos in `proof/`. To look through them:

```bash
npx playwright show-report proof/report
```

In CI, download the `proof` file from the run's summary page.

## Ship it

```bash
docker build -t salah-site .
docker run --rm -p 3000:3000 salah-site
```

## Work with the bots

In Claude Code, start in this folder and type a goal:

```text
/factory Add a GitHub link to my page
```

Matcha plans, Dango builds and opens a pull request, and Wasabi runs the site and reports PASS or FAIL. You approve the plan, and you do every merge. After every few merges, ask `@agent-nori` to look for repeated mistakes. Each bot's instructions are in `.claude/agents/`.

Working rules for coding agents are in [AGENTS.md](AGENTS.md).
