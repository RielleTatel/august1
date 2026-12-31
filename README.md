# Picnic Lunchbox · For Two

A cozy, private 3D picnic lunchbox web app for two people to tuck shared Polaroids, handwritten notes, quick photo snacks, and time-locked memories.

## Features
- **3D Hinged Picnic Lunchbox**: Tactile cream-enamel tin with stitched leather strap, brass clasp, and smooth CSS 3D open/close hinge animation.
- **Ambient Local-Time Lighting**: Automatically shifts between Morning Sun, Daylight Picnic, Golden Hour, and Cozy Evening based on your local clock (no external weather APIs), with an instant lighting preview toggle.
- **3 Fixed Bento Compartments ("Courses")**:
  - **Mains** — dates & trips
  - **Sides** — everyday snapshots & receipts
  - **Dessert** — short notes & inside jokes
- **Polaroid & Note Cards**: Playful tilt, drag-to-tilt inspection, 1-line caption & date stamp on the front, and smooth 3D flip to reveal the back-of-photo note.
- **Inside-Lid Pins**: Favorite Polaroid tucked under washi tape + editable Next Date Countdown ticket.
- **Time-Locked "Packed Lunches"**: Upload with an `unlock_at` timestamp to seal as a twine-tied kraft parcel until the timestamp arrives.
- **Shared "Pack a Snack" Slot**: Single-tap photo drop stamped **NEW** until opened (`opened_at`).
- **Stashed Draft Tray**: Discreet pocket under the box for uploading surprise photos before placing them or wrapping an unlock.
- **Client-Side Image Compression**: HTML5 Canvas resizes and compresses full photos (<= 1400px) and mobile thumbnails (<= 440px) right on-device before upload.
- **One-Click Backup Export**: Download all unlocked photos + full metadata as a `.zip` bundle or `.json` file.

## Getting Started (Instant Local Demo)
```bash
npm install
npm run dev
```
Open `http://localhost:3000`. Without Supabase env vars configured, the app runs immediately in **Local Demo Mode** with sample memories persisted locally in your browser's IndexedDB (demo lock PIN: `0801`).

## Connecting Supabase (Postgres, Storage & PIN / Magic Link Auth)
1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - `SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`, used only by Next.js server API routes to verify `boxes.pin_hash` and upload compressed files to the `picnic-memories` Storage bucket)
   - `PICNIC_SESSION_SECRET` (random 32+ char string for signing the HttpOnly PIN session cookie)
3. Restart `npm run dev` and create your shared 4–8 digit PIN box right from the lock screen (or add your two emails to `boxes.member_emails` to also sign in via Magic Link).
