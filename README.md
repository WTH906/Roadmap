# Roadmap — Vercel deployment guide

## What you need
- A GitHub account (free)
- A Vercel account (free) — sign up at vercel.com with GitHub

## Setup (10 minutes)

### 1. Push to GitHub

Create a new repo on GitHub, then:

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
4. Click **Deploy** — wait ~30 seconds

Your app is now live at `roadmap-your-username.vercel.app` but it needs storage.

### 3. Add Vercel KV (free Redis store)

1. In your Vercel dashboard, click on your project
2. Go to **Storage** tab
3. Click **Create** → **KV (Durable Redis)**
4. Pick the free tier, name it anything (e.g. `roadmap-store`)
5. Click **Create**
6. Vercel auto-adds the env vars (`KV_REST_API_URL`, `KV_REST_API_TOKEN`)

### 4. Set your access token

1. In your Vercel project, go to **Settings → Environment Variables**
2. Add a new variable:
   - Name: `ROADMAP_TOKEN`
   - Value: any secret string you want (e.g. `my-secret-2024`)
   - Environments: check all (Production, Preview, Development)
3. Click **Save**

### 5. Redeploy

Go to **Deployments** tab → click the three dots on the latest → **Redeploy**

This picks up the new env vars. Done.

### 6. Use it

1. Open your Vercel URL in any browser
2. Enter your token on the auth screen
3. The token is remembered per device (stored in localStorage)
4. All data syncs to Vercel KV — any device, same data

## How it works

- **Frontend**: single HTML file, no build step
- **Backend**: one serverless function (`/api/data`) that reads/writes JSON to Vercel KV
- **Auth**: your `ROADMAP_TOKEN` env var is checked on every API call
- **Sync**: saves are debounced (800ms after last edit), local cache as fallback
- **Sync dot** in top-right: green = saved, yellow = saving, red = error, gray = offline

## Free tier limits

Vercel KV free tier: 30,000 requests/day, 256MB storage. Your roadmap JSON is tiny and saves are debounced — you'd have to edit constantly all day to hit the limit.

## Custom domain (optional)

In Vercel project → Settings → Domains → add your domain and follow DNS instructions.
