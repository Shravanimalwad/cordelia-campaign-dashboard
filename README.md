# Cordelia Campaign Dashboard

Premium, responsive campaign business-intelligence dashboard for Cordelia Cruises. Built with Vite, vanilla JavaScript and CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build locally

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Extract this ZIP.
2. Push the contents of this folder to a GitHub repository, or import the repository directly into Vercel.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Keep Framework Preset as **Vite**.
5. Use `npm run build` as the Build Command and `dist` as the Output Directory.
6. Click **Deploy**.

The included `vite.config.js` uses `/` as the base path, which is appropriate for a Vercel domain. It is intentionally not configured for the GitHub Pages subdirectory.

## Demo data

Campaign figures are illustrative sample data. No backend or live advertising-platform connection is included. The dashboard includes inventory and region filters, search, CSV export, navigation and demo notification feedback.
