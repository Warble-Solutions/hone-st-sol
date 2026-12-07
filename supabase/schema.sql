-- Hone ST Solutions — Production Booking & Enquiry Schema (Supabase / PostgreSQL)
-- Supports Free Gita Chanting batches now and Paid Workshops (Razorpay) in the future.

create extension if not exists "pgcrypto";

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  schedule_label text not null,
  venue text not null default 'A-913, Titanium Business Park, Makarba, Ahmedabad',
  is_free boolean not null default true,
  price_inr integer not null default 0,
  max_seats_per_slot integer not null default 25,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.program_bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text unique not null,
  program_slug text not null,
  program_title text not null,
  event_date text not null,
  tickets_count integer not null check (tickets_count >= 1 and tickets_count <= 10),
  full_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  state text not null,
  pin_code text not null,
  notes text,
  amount_inr integer not null default 0,
  payment_status text not null default 'free' check (payment_status in ('free', 'pending', 'paid', 'refunded')),
  razorpay_order_id text,
  razorpay_payment_id text,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled', 'waitlisted')),
  created_at timestamptz not null default now()
);

create index if not exists idx_program_bookings_program_date
  on public.program_bookings (program_slug, event_date);

create index if not exists idx_program_bookings_email
  on public.program_bookings (email);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  organization text,
  subject text not null,
  message text not null,
  source_site text not null default 'honestsol.com',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (API routes use SUPABASE_SERVICE_ROLE_KEY server-side)
alter table public.programs enable row level security;
alter table public.program_bookings enable row level security;
alter table public.contact_enquiries enable row level security;

create policy "Public read active programs"
  on public.programs for select
  using (is_active = true);

-- Seed core Hone ST programs
insert into public.programs (slug, title, category, schedule_label, is_free, price_inr, max_seats_per_slot)
values
  ('gita-chanting-children', 'Gita Chanting Is Enchanting – For Children', 'Bhagavad Gita', 'Every Sunday, 11:00 AM – 12:00 PM', true, 0, 25),
  ('gita-chanting-adults', 'Gita Chanting Is Enchanting (Adults)', 'Bhagavad Gita', 'Monday to Friday, 3:00 PM – 4:00 PM', true, 0, 25),
  ('finance-for-non-finance', 'Finance for Non-Finance', 'Corporate & Individual', 'Upcoming Batch • Ahmedabad Centre', true, 0, 25),
  ('nuances-of-gita-chanting', 'Nuances of The Bhagavad Gita Chanting', 'Bhagavad Gita', '2-Hour Interactive Lab • Ahmedabad Centre', true, 0, 25),
  ('ownership-from-gita', 'Ownership from The Bhagavad Gita', 'Corporate & Leadership', '3-Hour Interactive Seminar • Ahmedabad Centre', true, 0, 25),
  ('seven-habits', '7 Habits of Highly Effective People', 'Leadership & Upskilling', '7 Focused Modules • Ahmedabad Centre', true, 0, 25),
  ('discover-the-arjuna-in-you', 'Discover the Arjuna in You', 'Signature Corporate Program', 'Half-Day / 1–2 Day Workshop', true, 0, 50)
on conflict (slug) do nothing;
