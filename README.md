# Roadmap — Vercel deployment guide

## What you need
- A GitHub account (free)
- A Vercel account (free) — sign up at vercel.com with GitHub

## Setup (10 minutes)

### 1. Push to GitHub

```bash
cd roadmap-vercel
git init
git add .
git commit -m "init"
git remote add origin git@github.com:YOUR_USERNAME/roadmap.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to **vercel.com/new**
2. Click **Import** next to your `roadmap` repo
3. Leave all settings as default
4. Click **Deploy**

### 3. Create a Blob store

1. In your Vercel dashboard, go to your project
2. Go to **Storage** tab
3. Click **Create** → **Blob**
4. Name it anything (e.g. `roadmap-store`)
5. Click **Create**

Vercel auto-adds the `BLOB_READ_WRITE_TOKEN` env var to your project.

### 4. Set your access token

1. Go to **Settings → Environment Variables**
2. Add:
   - Name: `ROADMAP_TOKEN`
   - Value: any secret string you choose
   - Environments: check all
3. Click **Save**

### 5. Redeploy

Go to **Deployments** tab → three dots on latest → **Redeploy**

### 6. Use it

1. Open your Vercel URL
2. Enter your token on the auth screen
3. Token is remembered per device
4. All data syncs via Vercel Blob — any device, same data

## How it works

- `public/index.html` — the full app (no build step)
- `api/data.js` — one serverless function, reads/writes JSON to Vercel Blob
- Auth via `ROADMAP_TOKEN` env var checked on every API call
- Saves debounced at 800ms, local cache as offline fallback
- Sync dot: green = saved, yellow = saving, red = error

## Free tier limits

Vercel Blob Hobby: 1GB storage, 10GB transfer/month.
Your roadmap JSON is a few KB — you'll never hit the limit.

## Custom domain (optional)

Settings → Domains → add your domain.
