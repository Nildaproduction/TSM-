# SOVND — Music Distribution Platform

A full-stack music distribution platform built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

---

## 🗂 Project Structure

```
sovnd-website/
├── src/
│   ├── app/
│   │   ├── page.tsx                  ← Public landing page
│   │   ├── login/page.tsx            ← Login / Sign up
│   │   ├── dashboard/
│   │   │   ├── layout.tsx            ← Dashboard shell + sidebar
│   │   │   ├── page.tsx              ← Overview
│   │   │   ├── releases/page.tsx     ← All releases
│   │   │   ├── upload/page.tsx       ← Upload music (multi-step)
│   │   │   ├── analytics/page.tsx    ← Stream analytics
│   │   │   ├── earnings/page.tsx     ← Royalties + withdraw
│   │   │   ├── marketing/page.tsx    ← Campaigns + pitching
│   │   │   ├── publishing/page.tsx   ← Publishing rights
│   │   │   └── settings/page.tsx     ← Account settings
│   │   └── api/
│   │       ├── invite/route.ts       ← Submit invite request
│   │       ├── releases/route.ts     ← GET + POST releases
│   │       ├── releases/[id]/route.ts← GET + PATCH + DELETE
│   │       ├── upload/route.ts       ← File upload to Supabase Storage
│   │       ├── analytics/route.ts    ← Stream data
│   │       └── earnings/route.ts     ← Royalty data
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   └── Hero.tsx
│   │   └── ui/
│   │       └── Modal.tsx
│   ├── hooks/index.ts                ← useReleases, useAnalytics, useEarnings, useUpload
│   ├── lib/
│   │   ├── data.ts                   ← Site content / constants
│   │   └── supabase/
│   │       ├── client.ts             ← Browser Supabase client
│   │       └── server.ts             ← Server Supabase client + admin
│   ├── middleware.ts                 ← Auth protection for /dashboard
│   └── types/index.ts
├── supabase/
│   └── migrations/001_schema.sql    ← Full DB schema — run this first!
├── .env.example                     ← Copy to .env.local
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Setup Guide

### 1. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/sovnd-website.git
cd sovnd-website
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Give it a name (e.g. `sovnd`) and set a database password
3. Wait for it to spin up (~2 min)

### 3. Run the database schema

1. In your Supabase dashboard → **SQL Editor**
2. Open `supabase/migrations/001_schema.sql`
3. Paste the entire file and click **Run**

This creates all tables, storage buckets, Row Level Security policies, and triggers.

### 4. Get your API keys

In Supabase → **Settings → API**:
- Copy `Project URL`
- Copy `anon public` key
- Copy `service_role` key (keep this secret!)

### 5. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Configure Supabase Auth

In Supabase → **Authentication → URL Configuration**:
- Site URL: `http://localhost:3000` (dev) or your domain (production)
- Redirect URLs: add `http://localhost:3000/dashboard`

### 7. Run the dev server

```bash
npm run dev
```

Visit:
- `http://localhost:3000` — landing page
- `http://localhost:3000/login` — sign in / sign up
- `http://localhost:3000/dashboard` — dashboard (requires login)

---

## 📦 Deploying to GitHub + Vercel

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sovnd-website.git
git push -u origin main
```

### Deploy with Vercel (recommended — free)

1. Go to [vercel.com](https://vercel.com) → Import your GitHub repo
2. Add your environment variables in the Vercel dashboard
3. Deploy — done! Your site is live.

> **Note:** Remove `output: 'export'` from `next.config.js` when deploying to Vercel (it's only needed for static GitHub Pages hosting).

### Or deploy to GitHub Pages (static only)

```bash
npm run build
# Upload the /out folder to GitHub Pages
```

> ⚠️ GitHub Pages doesn't support API routes. Use Vercel for full backend support.

---

## 🗄 Database Tables

| Table | Purpose |
|-------|---------|
| `profiles` | User accounts (extends Supabase auth) |
| `invite_requests` | Waitlist / invite applications |
| `artists` | Artists managed by label accounts |
| `releases` | Music releases (singles, EPs, albums) |
| `tracks` | Individual tracks within releases |
| `royalty_splits` | Per-track revenue splits between collaborators |
| `analytics` | Daily stream counts per platform per release |
| `earnings` | Royalty amounts per release per period |
| `payouts` | Withdrawal history |
| `smart_links` | Short links for releases |
| `playlist_pitches` | Playlist submission tracking |

---

## 🗂 Supabase Storage Buckets

| Bucket | Access | Purpose |
|--------|--------|---------|
| `audio` | Private | Audio files (WAV, FLAC, MP3) |
| `artwork` | Public | Cover artwork (JPG, PNG) |

Files are stored at path: `userId/releaseId/filename`

---

## 🔐 How Auth Works

1. User signs up at `/login`
2. Supabase sends confirmation email
3. On confirm, a `profile` row is auto-created via database trigger
4. Middleware (`src/middleware.ts`) protects all `/dashboard` routes
5. Unauthenticated users are redirected to `/login`

---

## 🎵 Upload Flow

1. User fills in release info → `POST /api/releases` creates DB record
2. User uploads artwork → `POST /api/upload` (type: "artwork") → stored in `artwork` bucket
3. User uploads audio file(s) → `POST /api/upload` (type: "audio") → stored in `audio` bucket
4. User submits for review → release status changes to `review`
5. Admin approves → status changes to `live`

---

## 🔧 Customizing

- **Branding:** Change `SOVND` to your name in `src/lib/data.ts`, `layout.tsx`, and CSS
- **Colors:** Edit CSS variables in `src/app/globals.css`
- **Platforms:** Edit the `PLATFORMS` array in `src/lib/data.ts`
- **Pricing:** Edit `PRICING_TIERS` in `src/lib/data.ts`
- **Email notifications:** Add [Resend](https://resend.com) in `src/app/api/invite/route.ts`

---

## 📞 Support

Replace with your own contact. Built with ❤️ using Next.js + Supabase.
