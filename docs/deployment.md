# Deployment

Static export via GitHub Actions → GitHub Pages.

## Workflow

**File:** `.github/workflows/deploy.yml`

Triggers on push to `main` (change `branches` if your default branch differs).

1. `npm ci` && `npm run build`
2. Upload `out/` as Pages artifact
3. Deploy with `actions/deploy-pages`

## GitHub setup

1. Repo → **Settings → Pages**
2. **Build and deployment → Source:** GitHub Actions
3. Push to the configured branch; workflow runs automatically

## Custom domain

- `public/CNAME` contains `vpro.sh` and is copied to `out/` on build
- Point DNS A/CNAME records at GitHub Pages ([GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site))

## `.nojekyll` is required

`public/.nojekyll` must exist. Without it, GitHub Pages' Jekyll step ignores `_next/`, and the site loads with no CSS or JavaScript.

Verify after deploy: `https://vpro.sh/_next/static/css/...` should return CSS, not 404.

## Subdirectory hosting

For `username.github.io/repo-name/`, set in `next.config.ts`:

```typescript
basePath: '/repo-name',
```

## Local preview

```bash
npm run build
npx serve out
```

## Troubleshooting

| Symptom | Likely cause |
|---------|----------------|
| Blank / unstyled GUI | Missing `.nojekyll` or `_next/` 404 |
| 404 on `/gui/` | Stale build; wrong branch deployed |
| Old content after push | Workflow failed; check Actions tab |
| `main` vs `master` | Align workflow `branches` with your default branch |
