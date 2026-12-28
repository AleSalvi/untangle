# Untangle

Static Astro, Tailwind CSS and TypeScript site. The root redirects to `/nl/`.
English and Italian start at `/en/` and `/it/`. Each language has a home page
and separate `privacy/` and `cookies/` pages. Language links preserve the route
and URL fragment. They do not transfer form entries.

## Local development

Use Node.js 24 LTS and Yarn Classic 1.22. On Windows, if Node is installed
through nvm-windows but is not on PATH, use `nvm list` to find the installed
version. For the tested version, this PowerShell setting affects only the
current terminal:

```powershell
$env:Path = "$env:NVM_HOME\v24.14.0;$env:Path"
```

```powershell
yarn install --frozen-lockfile
yarn dev
yarn astro dev status
```

Open the address reported by Astro (normally `http://localhost:4321/nl/`).
`yarn dev` runs `astro dev --background`. Use `yarn astro dev logs` to see
logs and `yarn astro dev stop` to stop it.

```powershell
yarn run check
yarn build
yarn preview
```

Preview serves the production build until Ctrl+C. Publish only `dist/`,
not the design board or source directory. Configure the host to serve directory
indexes with trailing slashes and preferably redirect `/` to `/nl/` by HTTP.

## GitHub Pages

The public demo at https://alesalvi.github.io/untangle/ is served from
the root of `gh-pages`. `main` contains source only. Pushing `main` does
not publish an update. To rebuild and publish from a clean checkout:

```powershell
$env:PAGES_BASE = '/untangle/'
yarn build
Remove-Item Env:PAGES_BASE
```

Only after a successful build, run the following from the repository root.
Use a fresh worktree path. Review the staged files for obsolete assets before
committing; remove stale files from the deployment worktree only.

```powershell
git fetch origin
git worktree add ..\untangle-pages gh-pages
git -C ..\untangle-pages pull --ff-only origin gh-pages
Get-ChildItem .\dist -Force | Copy-Item -Destination ..\untangle-pages -Recurse -Force
git -C ..\untangle-pages add -A
git -C ..\untangle-pages status --short
git -C ..\untangle-pages commit -m "[WIP] Update Untangle site"
git -C ..\untangle-pages push origin gh-pages
git worktree remove ..\untangle-pages
```

## Before commercial launch

- Replace all fictional details in [src/company.ts](src/company.ts): email,
  telephone, city, country code, KVK registration and VAT ID. If moving to a
  custom domain, update the site origin and remove the Pages subpath.
  Check the translated country labels if moving outside the Netherlands.
  Rebuild to regenerate canonical URLs, alternate links, social metadata and
  `sitemap-index.xml`. Confirm the public domain serves HTTPS.
- Review the copy, SEO metadata and legal drafts in [Dutch](src/i18n/nl.ts),
  [English](src/i18n/en.ts) and [Italian](src/i18n/it.ts). Have a legal
  professional verify the controller details, lawful bases, actual processors,
  hosting logs, retention periods, transfers, safeguards and rights under
  GDPR/AVG. Replace draft instructions only after sign-off.
- [Contact form](src/Contact.astro) is a **local simulation**. It checks
  input in the browser, does not send or persist entries, and disables
  submission without JavaScript. Use fictional data only. Before accepting
  real requests, implement a secure endpoint, server-side validation, abuse
  protection, delivery and retention rules. Update all translations, success
  and failure states and legal notices. Test actual delivery before launch.
- No analytics, non-essential cookies or external font requests are included.
  Check the hosting environment too. Obtain consent before enabling optional
  tracking and provide an equally accessible withdrawal control.
- Check all languages at mobile and desktop widths: keyboard navigation,
  focus, menu dismissal, FAQ, form errors and success, language changes on
  each route, reduced motion and zoom. Repeat Lighthouse on the deployed
  home pages (target above 90 in each category). Automated checks do not
  replace a manual WCAG 2.2 AA review with assistive technology.
