-- Run this in Supabase Dashboard -> SQL Editor after creating your project.
-- 1. Create a PRIVATE Storage bucket named: template-zips
--    (Storage -> New bucket -> Name: template-zips -> Public bucket: OFF)
--    Then upload all .zip files from /Users/greenworks/template-factory/dist into template-zips.

create table if not exists public.template_orders (
  id uuid primary key default gen_random_uuid(),
  razorpay_order_id text not null unique,
  razorpay_payment_id text not null unique,
  template_id text not null,
  template_slug text not null,
  template_name text not null,
  zip_file text not null,
  amount_inr integer not null,
  buyer_name text,
  buyer_email text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

alter table public.template_orders enable row level security;

-- Keep table private; server routes use SUPABASE_SERVICE_ROLE_KEY which bypasses RLS.
create index if not exists idx_template_orders_slug
  on public.template_orders (template_slug, created_at desc);
