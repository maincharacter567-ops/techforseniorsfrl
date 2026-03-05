# Computer Technology Mentors (CTM) — NGO Platform

Production-ready full-stack web app: **public portal** + **password-protected admin dashboard (CMS)**. Data-driven so you can scale to 100+ workshops without editing code.

## Stack

- **Next.js 14** (App Router), React 18, TypeScript
- **Tailwind CSS** (navy/white/gray, responsive, WCAG-friendly)
- **Prisma** + **SQLite** (dev); use **PostgreSQL** in production by changing `DATABASE_URL`
- **Auth**: session cookie + JWT for `/admin` (role-based, admin only)

## Setup

1. **Install dependencies**
   ```bash
   cd ctm-ngo
   npm install
   ```

2. **Environment**
   - Copy `.env.example` to `.env`
   - Set `DATABASE_URL="file:./dev.db"` for local SQLite
   - Set `JWT_SECRET` to a long random string in production
   - Optional: `ADMIN_EMAIL` and `ADMIN_PASSWORD` for seed user

3. **Database**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```

4. **Run**
   ```bash
   npm run dev
   ```
   - Public site: **http://localhost:3000**
   - Admin: **http://localhost:3000/admin** (login with seed credentials)

## Public Portal

- **Hero**: Headline and subheadline from CMS (About/Mission)
- **Live impact**: Seniors per workshop, hours taught, NGO status (from DB)
- **Curriculum**: Searchable video gallery (YouTube/Vimeo), filters by category (Basics, Cybersecurity, Social Media), tag search
- **Resource center**: Downloadable PDFs (from DB) + high-contrast support form (submissions stored in DB)
- **One-click accessibility**: Header toggle → larger text (24px+) and high-contrast dark mode; preference saved in `localStorage`

## Admin Dashboard (`/admin`)

- **Video manager**: Add / edit / delete videos (title, description, URL, category, tags). Updates public gallery immediately.
- **Text editor**: Edit “About Us” mission and optional announcement banner; live-sync to public site.
- **Stat updater**: Edit seniors served, meeting count, hours taught, seniors per workshop, NGO status; homepage updates.
- **Resource manager**: Upload PDFs, title + description, public/private; controls what’s visible on the site.
- **Support requests**: View all Technical Support form submissions.

All content is stored in the database; no code changes needed to manage 100+ workshops, stats, or resources.

## Database (Prisma)

- **User**: admin login (email, hashed password, role)
- **Video**: title, description, url, category, tags
- **Stat**: single row — seniorsServed, meetingCount, hoursTaught, seniorsPerWorkshop, ngoStatus
- **Resource**: title, description, fileUrl, isPublic
- **SupportRequest**: name, email, message
- **ContentBlock**: id, value (e.g. aboutMission, announcementBanner)

## Production

- Set `DATABASE_URL` to PostgreSQL (or your DB).
- Set a strong `JWT_SECRET`.
- Run `npx prisma migrate deploy` and seed if needed.
- PDF uploads go to `public/uploads/`; for scale, replace with cloud storage (e.g. S3) and store `fileUrl` accordingly.
