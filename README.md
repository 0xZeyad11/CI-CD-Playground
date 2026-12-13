# CI/CD Playground — Level 1

A deliberately small TypeScript HTTP service. Your task is to build the CI pipeline; the application code is already provided.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```bash
npm install
# Commit the generated package-lock.json before setting up CI.
npm run typecheck
npm test
npm run build
npm start
```

Then open `http://localhost:3000/health` or `http://localhost:3000/quote-example`.

## Your challenge: GitHub Actions CI

Create `.github/workflows/ci.yml` yourself. Do not commit `node_modules/` or `dist/`. The starter intentionally omits `package-lock.json`: generate it with the first `npm install`, commit it, and then use `npm ci` in CI.

### Level 1 — Required

1. Run the workflow on every push and pull request targeting `main`.
2. Use an Ubuntu GitHub-hosted runner.
3. Check out the repository.
4. Set up Node.js 22 and enable npm dependency caching.
5. Install dependencies reproducibly (use the lockfile).
6. Run type checking, tests, and the production build.
7. Make the workflow fail when any required command fails.

### Level 1 — Quality requirements

- Use a sensible job and step naming scheme.
- Avoid installing dependencies more than once unnecessarily.
- Do not use `continue-on-error` to hide failures.
- Do not hard-code secrets or credentials.
- Use the least permissions necessary.

### Submission

Commit your workflow at `.github/workflows/ci.yml`, then paste the YAML here (or share the workflow file). I will review it and give you a score plus specific corrections.

## Next levels (not part of this submission)

- **Level 2:** Add a Dockerfile and build the container image in CI.
- **Level 3:** Publish the image to GitHub Container Registry (GHCR) securely.
- **Level 4:** Add deployment to a staging environment, with protected secrets and environment approvals.
- **Level 5:** Add production deployment, rollback strategy, and release tagging.
