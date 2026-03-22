# Samanvaya Web

Initial Next.js foundation for a dance school website with:

- Public-facing pages for visitors
- A real admin area for content and image management
- Tailwind CSS styling
- Supabase client scaffolding for auth, storage, and content data

## Planned stack

- Next.js
- React
- Tailwind CSS
- Supabase
- Vercel deployment

## Run locally

1. Install Node.js 20 or newer
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.local
```

4. Start development server:

```bash
npm run dev
```

5. Create a Supabase project and paste values into `.env.local`
6. In the Supabase SQL Editor, run `supabase/schema.sql`
7. In Supabase Authentication, create your admin user with email/password

## Admin features

- Sign in with Supabase Auth
- Save site content to `site_content`
- Upload images to the Supabase Storage bucket `gallery`
- Publish or unpublish images in `gallery_images`
- Show published images on the public gallery page

## Next implementation step

- Connect homepage, about, and contact pages to dynamic Supabase content
- Add richer dance-form editing
- Deploy on Vercel with production environment variables
