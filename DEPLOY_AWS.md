# Deploy this site to AWS (public URL)

**Note:** AWS is **not free** — you pay for S3 storage, CloudFront/Amplify traffic, and (for Amplify) build minutes. Amounts are small for low traffic but not zero. For **free hosting with no maintenance cost**, see **DEPLOY_FREE.md** (Netlify, GitHub Pages, Cloudflare Pages, Vercel).

You have two main options. **Option A (Amplify)** is the fastest. **Option B (S3 + CloudFront)** gives you full control.

---

## Option A: AWS Amplify Hosting (recommended)

Amplify builds your app and serves it with HTTPS. It handles the SPA so `/about`, `/services`, `/contact` work on refresh.

### 1. Build the app locally (optional check)

```bash
cd c:\GOLang\Website
npm run build
```

You should see a `dist/` folder. Amplify will run this for you in the cloud.

### 2. Push your code to Git

- Create a repo on **GitHub**, **GitLab**, **Bitbucket**, or **AWS CodeCommit**.
- Push your project (excluding `node_modules` and `dist/` — use `.gitignore`).

### 3. Connect Amplify to your repo

1. Open [AWS Amplify Console](https://console.aws.amazon.com/amplify/).
2. Click **Create new app** → **Host web app**.
3. Choose your Git provider and **authorize**.
4. Select the repo and branch (e.g. `main`).
5. **Build settings** — Amplify usually detects the app. Confirm:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Base directory:** (leave empty unless your app is in a subfolder)
6. Click **Next**, then **Save and deploy**.

### 4. Get your URL

When the build finishes, Amplify gives you a URL like:

`https://main.xxxxxxxx.amplifyapp.com`

Anyone can visit that. For a custom domain: in Amplify go to **Hosting** → **Domain management** and add your domain.

---

## Option B: S3 + CloudFront (manual)

You upload the built files to S3 and put CloudFront in front for HTTPS and SPA routing.

### 1. Build the app

```bash
cd c:\GOLang\Website
npm run build
```

### 2. Create an S3 bucket

1. Open [S3 Console](https://console.aws.amazon.com/s3/).
2. **Create bucket** — e.g. `my-lead-gen-website` (must be globally unique).
3. Uncheck **Block all public access** (we’ll make the bucket contents public for the site).
4. Create the bucket.

### 3. Enable static website hosting on S3

1. Open the bucket → **Properties**.
2. **Static website hosting** → **Edit**.
3. Choose **Enable**.
4. **Hosting type:** Host a static website.
5. **Index document:** `index.html`.
6. **Error document:** `index.html` (so React Router routes like `/contact` work when someone refreshes or opens the URL directly).
7. Save.

### 4. Set bucket policy (public read)

1. Bucket → **Permissions** → **Bucket policy**.
2. Use a policy like (replace `BUCKET_NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::BUCKET_NAME/*"
    }
  ]
}
```

### 5. Upload the build

1. Bucket → **Objects** → **Upload**.
2. Add **all files and folders** inside `dist/` (e.g. drag the contents of `dist/` so `index.html` is at the root of the bucket).
3. Upload.

You can use the S3 **Static website hosting** endpoint (under **Properties**) to test, but it’s HTTP only. For HTTPS and a nicer URL, use CloudFront.

### 6. Create a CloudFront distribution

1. Open [CloudFront Console](https://console.aws.amazon.com/cloudfront/).
2. **Create distribution**.
3. **Origin domain:** choose your S3 bucket (e.g. `my-lead-gen-website.s3.amazonaws.com` or the website endpoint `my-lead-gen-website.s3-website-region.amazonaws.com`).
   - If you use the **website endpoint** (recommended for S3 static hosting), use that as the origin and leave **Origin access** as “Legacy access identities” or create an OAI as needed.
4. **Default root object:** `index.html`.
5. **Error pages (optional but recommended for SPA):**
   - Add custom error response: **HTTP error code** `403`, **Response page path** `/index.html`, **HTTP response** `200`.
   - Add another: **HTTP error code** `404`, **Response page path** `/index.html`, **HTTP response** `200`.
   This makes `/about`, `/services`, `/contact` work when opened directly.
6. Create distribution.

### 7. Use the CloudFront URL

After the distribution is deployed, use the **Distribution domain name** (e.g. `d1234abcd.cloudfront.net`) as your site URL. It’s HTTPS. For a custom domain, add an alternate domain name (CNAME) and an ACM certificate in the same region as CloudFront.

---

## Summary

| Method              | Best for              | HTTPS | SPA routing | Custom domain |
|---------------------|------------------------|-------|-------------|----------------|
| **Amplify**         | Easiest, Git-based     | Yes   | Yes         | Yes           |
| **S3 + CloudFront**  | Full control, no Git  | Yes   | Yes (if configured) | Yes   |

For “so anyone can visit,” either option works. Prefer **Amplify** if you use Git; use **S3 + CloudFront** if you only want to upload a build and not connect a repo.
