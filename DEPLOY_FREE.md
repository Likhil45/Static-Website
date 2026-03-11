# Deploy for free (no maintenance cost)

These options are **free** for typical personal/small sites — no credit card, no ongoing cost.

---

## Option 1: Netlify (easiest, recommended)

- **Cost:** Free tier (100 GB bandwidth/month, 300 build min/month).
- **No credit card** required for the free tier.
- Handles your SPA (React Router) automatically.

### Steps

1. Push your project to **GitHub** (create a repo and push; use the existing `.gitignore`).
2. Go to [netlify.com](https://www.netlify.com) → **Sign up** (with GitHub).
3. **Add new site** → **Import an existing project** → choose **GitHub** and your repo.
4. Netlify will detect the build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

You get a URL like `https://your-site-name.netlify.app`. Every push to your main branch will auto-deploy. No maintenance, no cost on the free tier.

---

## Option 2: GitHub Pages

- **Cost:** Free.
- You need a **GitHub account**. Build can be done on your PC or with GitHub Actions.

### Steps

1. Push your project to a **GitHub** repo.
2. Install the **gh-pages** package and add a deploy script:
   ```bash
   npm install --save-dev gh-pages
   ```
   In `package.json`, add a **"homepage"** and a **"deploy"** script (see below).
3. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```
4. In GitHub: **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **gh-pages** → folder **/ (root)** → Save.

Your site will be at `https://<username>.github.io/<repo-name>/`.  
For React Router (SPA), you need a 404 redirect so all routes serve `index.html` — add a `404.html` that redirects to `index.html` with the same path (see “SPA on GitHub Pages” below).

### package.json additions (GitHub Pages)

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME`. If the repo is `my-lead-gen`, the URL is `https://YOUR_USERNAME.github.io/my-lead-gen/`.  
**Important:** In `vite.config.ts` set `base: '/YOUR_REPO_NAME/'` so assets load correctly (e.g. `base: '/my-lead-gen/'`).

### SPA on GitHub Pages

GitHub Pages doesn’t support server-side redirects. Use a **404.html** that loads your app:

1. After `npm run build`, copy `dist/index.html` to `dist/404.html` (so both exist in `dist/`).
2. Add a script in **index.html** (and 404.html) that rewrites the path (e.g. so `/contact` is handled by the app). Or use a simple 404.html that contains a meta refresh or a one-line script that loads `index.html` with the current path.  
   Simpler approach: use a **GitHub Action** that builds and deploys and copies `index.html` to `404.html` in the build output so every path serves the SPA.

---

## Option 3: Cloudflare Pages

- **Cost:** Free; generous bandwidth.
- Connect **Git** or upload the built `dist/` folder.

### Steps

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com) → **Create a project** → **Connect to Git** (e.g. GitHub).
2. Select repo and branch. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Deploy. You get `https://your-project.pages.dev`. SPA routing works with Cloudflare’s default handling.

---

## Option 4: Vercel

- **Cost:** Free hobby tier.
- Connect GitHub repo; Vercel detects Vite and sets build/output.

### Steps

1. Push code to **GitHub**.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import your repo.
3. **Build command:** `npm run build` — **Output directory:** `dist`. Deploy.
4. Site is at `https://your-project.vercel.app`. SPA works by default.

---

## Summary

| Option           | Cost  | Ease        | SPA support |
|------------------|-------|------------|-------------|
| **Netlify**      | Free  | Easiest    | Yes         |
| **Cloudflare Pages** | Free | Easy       | Yes         |
| **Vercel**       | Free  | Easy       | Yes         |
| **GitHub Pages** | Free  | Extra config (base path, 404) | Yes with setup |

**Recommendation:** Use **Netlify** or **Cloudflare Pages** for zero maintenance and no cost. Avoid AWS if you want to keep it free.
