# Ankit Bhatt — Solutions Architect & Engineering Lead Portfolio

Static portfolio built with **Astro + Tailwind CSS**, pre-configured for zero-config deployment on **GitHub Pages (`<username>.github.io`)**.

## Features Included
- **Interactive System Architecture Blueprint**: Clickable 4-tier architecture explorer detailing dual-layer Apollo GraphQL + Redis caching for 1M+ req/hr BFCM traffic.
- **Terminal Identity Card (`~/ankitbhatt.dev`)**: Quick technical snapshot of leadership scope, peak scale, and core stack.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Instant keyboard navigation across case studies, career timeline, and external profiles.
- **Dark / Light Mode Toggle**: Persisted in `localStorage` with blueprint grid styling.
- **Automated GitHub Actions Workflow**: `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.

## Local Development
```bash
npm install
npm run dev
```

## Updating Content
All resume details, metrics, architecture nodes, and case studies live in a single typed file:
`src/data/portfolio.ts`
