# ⬡ GD Global — Launch Guide

A global Geometry Dash community platform with level requests, news, and real-time chat.
**Free to host. Global. No credit card required.**

---

## 🗂 Tech Stack

| Layer | Tool | Cost |
|-------|------|------|
| Frontend | React | Free |
| Backend / Database | Supabase | Free (up to 500MB) |
| Hosting | Vercel or Netlify | Free |
| Realtime Chat | Supabase Realtime | Free |

---

## STEP 1 — Set up Supabase (your free database)

1. Go to **https://supabase.com** and create a free account
2. Click **"New Project"** → name it `gd-global` → choose a region (EU Frankfurt for Germany)
3. Wait ~2 minutes for it to start up
4. Go to **SQL Editor** (left sidebar) → paste the entire contents of `supabase_setup.sql` → click **Run**
5. Go to **Settings → API** and copy:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon / public key** (long string starting with `eyJ...`)
6. Go to **Database → Replication** → enable Realtime for tables:
   - `level_requests`
   - `news_posts`
   - `chat_messages`

---

## STEP 2 — Configure the app

1. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```
2. Open `.env` and fill in your values:
   ```
   REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJ...
   ```

---

## STEP 3 — Create the Owner account

1. Run the app locally (see Step 4)
2. Go to `/register` and create an account with:
   - **Username:** `thebestall`  ← must be exactly this
   - **Password:** `suma2507`
   - Any email you want
3. This account gets the ⭐ Owner badge and can post news

---

## STEP 4 — Run locally

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Opens at **http://localhost:3000**

---

## STEP 5 — Deploy globally (free)

### Option A: Vercel (Recommended — fastest)

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel` in the project folder
3. Follow the prompts
4. Add environment variables in Vercel dashboard:
   - Go to your project → Settings → Environment Variables
   - Add `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`
5. Redeploy: `vercel --prod`
6. Your site is live at `https://your-project.vercel.app` 🎉

### Option B: Netlify

1. Run: `npm run build`
2. Go to **https://netlify.com** → drag & drop the `build/` folder
3. Go to Site Settings → Environment Variables → add your Supabase keys
4. Trigger a new deploy

### Option C: GitHub + Vercel (Auto-deploy on push)

1. Create a GitHub repo and push this project
2. Connect to Vercel → it auto-deploys on every git push
3. Add env variables in Vercel dashboard

---

## STEP 6 — Custom Domain (optional, free)

- **Vercel:** Settings → Domains → add your domain
- **Freenom** (freenom.com): get a free `.tk` / `.ml` domain
- **Cloudflare:** manage DNS for free

---

## 📋 Features

- ✅ **Level Requests** — any registered user can submit, newest first
- ✅ **Owner News** — only `thebestall` can post/delete news
- ✅ **Global Chat** — real-time chat for all registered users
- ✅ **Owner Badge** — ⭐ shown on `thebestall` across the site
- ✅ **Delete control** — users delete their own requests, owner deletes anything
- ✅ **Impressum** — German legal page (fill in your real info!)
- ✅ **Purple Space Theme** — custom GD-inspired design

---

## ⚠️ Before Going Live

1. Fill in the **Impressum** page with your real name and address
2. If you're under 18, your parent/guardian must be listed
3. Change the bracketed `[placeholders]` in `ImpressumPage.js`
4. Consider adding email verification in Supabase Auth settings

---

## 🔧 Common Issues

**"Invalid API key"** → Check your `.env` file has no spaces around `=`

**Messages not updating live** → Enable Realtime in Supabase Dashboard → Database → Replication

**Can't register** → Check Supabase → Authentication → Settings → make sure email signup is enabled

**Owner badge not showing** → Make sure username is exactly `thebestall` (lowercase, no spaces)
