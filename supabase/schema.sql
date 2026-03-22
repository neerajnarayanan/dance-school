create extension if not exists "pgcrypto";

create table if not exists public.site_content (
  id bigint primary key,
  school_name text not null,
  tagline text not null,
  intro text not null default '',
  about text not null default '',
  home_hero_title text not null,
  home_intro text not null,
  school_experience_title text not null,
  school_experience_description text not null,
  school_experience_item_1 text not null,
  school_experience_item_2 text not null,
  school_experience_item_3 text not null,
  about_page_title text not null,
  about_page_description text not null,
  about_philosophy_title text not null,
  about_philosophy_body text not null,
  about_point_1 text not null,
  about_point_2 text not null,
  about_point_3 text not null,
  contact_page_title text not null,
  contact_page_description text not null,
  contact_inquiry_title text not null,
  contact_inquiry_body text not null,
  contact_email text not null,
  contact_phone text not null,
  location text not null,
  whatsapp_number text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content add column if not exists home_hero_title text default '';
alter table public.site_content add column if not exists home_intro text default '';
alter table public.site_content add column if not exists school_experience_title text default '';
alter table public.site_content add column if not exists school_experience_description text default '';
alter table public.site_content add column if not exists school_experience_item_1 text default '';
alter table public.site_content add column if not exists school_experience_item_2 text default '';
alter table public.site_content add column if not exists school_experience_item_3 text default '';
alter table public.site_content add column if not exists about_page_title text default '';
alter table public.site_content add column if not exists about_page_description text default '';
alter table public.site_content add column if not exists about_philosophy_title text default '';
alter table public.site_content add column if not exists about_philosophy_body text default '';
alter table public.site_content add column if not exists about_point_1 text default '';
alter table public.site_content add column if not exists about_point_2 text default '';
alter table public.site_content add column if not exists about_point_3 text default '';
alter table public.site_content add column if not exists contact_page_title text default '';
alter table public.site_content add column if not exists contact_page_description text default '';
alter table public.site_content add column if not exists contact_inquiry_title text default '';
alter table public.site_content add column if not exists contact_inquiry_body text default '';
alter table public.site_content add column if not exists whatsapp_number text default '';

create table if not exists public.dance_forms (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  origin text not null,
  description text not null,
  highlight_1 text not null,
  highlight_2 text not null,
  highlight_3 text not null,
  image_url text not null,
  sort_order integer not null default 1
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Recent Performances',
  blurb text not null default '',
  image_path text not null unique,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.gallery_images add column if not exists category text default 'Recent Performances';
alter table public.gallery_images add column if not exists blurb text default '';

insert into public.site_content (
  id,
  school_name,
  tagline,
  intro,
  about,
  home_hero_title,
  home_intro,
  school_experience_title,
  school_experience_description,
  school_experience_item_1,
  school_experience_item_2,
  school_experience_item_3,
  about_page_title,
  about_page_description,
  about_philosophy_title,
  about_philosophy_body,
  about_point_1,
  about_point_2,
  about_point_3,
  contact_page_title,
  contact_page_description,
  contact_inquiry_title,
  contact_inquiry_body,
  contact_email,
  contact_phone,
  location,
  whatsapp_number
)
values (
  1,
  'Samanvaya',
  'Classical dance training rooted in grace, discipline, and cultural continuity.',
  'Samanvaya is imagined as a nurturing performing centre where tradition and expression meet.',
  'Samanvaya can present itself as a school that develops both technical grounding and expressive confidence.',
  'A classical performing centre shaped with devotion, discipline, and artistry.',
  'Samanvaya is imagined as a nurturing performing centre where tradition and expression meet.',
  'A calm, expressive web presence for students, families, and audiences.',
  'The public experience is designed to present the school beautifully, while the admin side lets you update images and content without changing code.',
  'Introduce Mohiniyattam through its flowing torso work, lyrical abhinaya, and Kerala-rooted elegance.',
  'Present Bharatanatyam with clarity around posture, rhythm, geometry, and devotional stage energy.',
  'Show new students how training, rehearsal, and performance come together in a disciplined learning space.',
  'A space where classical movement is taught with patience, rigor, and reverence.',
  'This page shares the school story, teaching philosophy, faculty spirit, and the values new families can expect when they discover Samanvaya.',
  'Teaching philosophy',
  'Samanvaya can present itself as a school that develops both technical grounding and expressive confidence.',
  'Structured training',
  'Performance preparation',
  'Cultural continuity',
  'Keep inquiries simple and welcoming for new students and families.',
  'This section can be connected to your actual phone number, email, class location, and social links from the admin content settings.',
  'Inquiry flow',
  'In the next stage, this page can connect to a WhatsApp inquiry CTA or direct contact workflow.',
  'hello@samanvaya.example',
  '+91 00000 00000',
  'Add your studio address here',
  '919000000000'
)
on conflict (id) do nothing;

insert into public.dance_forms (slug, name, origin, description, highlight_1, highlight_2, highlight_3, image_url, sort_order)
values
(
  'mohiniyattam',
  'Mohiniyattam',
  'Kerala',
  'Mohiniyattam is presented as the graceful, lyrical soul of Samanvaya, with emphasis on fluid lines, expressive abhinaya, and measured rhythm.',
  'Soft circular movement',
  'Expressive storytelling',
  'Classical Kerala heritage',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Mohiniyattam%20dance%20performance%20by%20Guru%20Jaya%20Prava%20Menon%27s%20disciples%20at%20Youth%20Festival%202012%20Delhi%20IMG%203064%2007.jpg',
  1
),
(
  'bharatanatyam',
  'Bharatanatyam',
  'Tamil Nadu',
  'Bharatanatyam brings strong geometry, rhythmic precision, and devotional depth, balancing poise with dynamic footwork and sculptural form.',
  'Strong adavus',
  'Temple-rooted tradition',
  'Powerful stage presence',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Bharatanatyam%20danseuse.jpg',
  2
)
on conflict (slug) do nothing;

alter table public.site_content enable row level security;
alter table public.dance_forms enable row level security;
alter table public.gallery_images enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content for select to anon, authenticated using (true);

drop policy if exists "Authenticated users can upsert site content" on public.site_content;
create policy "Authenticated users can upsert site content" on public.site_content for all to authenticated using (true) with check (true);

drop policy if exists "Public can read dance forms" on public.dance_forms;
create policy "Public can read dance forms" on public.dance_forms for select to anon, authenticated using (true);

drop policy if exists "Authenticated users can manage dance forms" on public.dance_forms;
create policy "Authenticated users can manage dance forms" on public.dance_forms for all to authenticated using (true) with check (true);

drop policy if exists "Public can read published gallery images" on public.gallery_images;
create policy "Public can read published gallery images"
on public.gallery_images
for select
to anon, authenticated
using (is_published = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated users can manage gallery images" on public.gallery_images;
create policy "Authenticated users can manage gallery images"
on public.gallery_images
for all
to authenticated
using (true)
with check (true);

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

drop policy if exists "Public can view gallery bucket" on storage.objects;
create policy "Public can view gallery bucket" on storage.objects for select to anon, authenticated using (bucket_id = 'gallery');

drop policy if exists "Authenticated users can upload gallery bucket" on storage.objects;
create policy "Authenticated users can upload gallery bucket" on storage.objects for insert to authenticated with check (bucket_id = 'gallery');

drop policy if exists "Authenticated users can update gallery bucket" on storage.objects;
create policy "Authenticated users can update gallery bucket" on storage.objects for update to authenticated using (bucket_id = 'gallery') with check (bucket_id = 'gallery');

drop policy if exists "Authenticated users can delete gallery bucket" on storage.objects;
create policy "Authenticated users can delete gallery bucket" on storage.objects for delete to authenticated using (bucket_id = 'gallery');
