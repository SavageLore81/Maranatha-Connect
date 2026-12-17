# Maranatha Connect

Bilingual (Spanish/English) React + TypeScript starter for the Maranatha Church and Bible Institute portal.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Build

Run `npm run build`. The production site is generated in `dist/`.

## GitHub Pages

The included GitHub Actions workflow builds and deploys on pushes to `main`.
In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

## Security

- Never commit `.env` files, passwords, API keys, or real student data.
- `.gitignore` excludes local environment files.
- Use hosting-provider environment variables for production secrets.
- Do not put Supabase service-role keys in browser code.
