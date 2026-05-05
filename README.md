# Portfolio — Mohanaprabha R

This is a Vite + React portfolio project.

Run locally:

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Build:

```bash
npm run build
npm run preview
```

Deployment:

- This repository includes a GitHub Actions workflow `.github/workflows/deploy.yml` which builds the project and deploys the static output from `dist/client` to the `gh-pages` branch using the repository's `GITHUB_TOKEN` (no additional secrets required).
- After pushing to `main`, the workflow will run and publish the site to GitHub Pages. You may need to enable Pages in the repository settings and set the Source to the `gh-pages` branch if required.

Contact form:

- The contact form on the site composes a `mailto:` URL and opens the user's mail client. No backend is required. If you want server-side email delivery, I can integrate a service like Formspree or EmailJS.
