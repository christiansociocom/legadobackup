
-- Enums
create type public.app_role as enum ('admin', 'staff', 'guest');
create type public.booking_status as enum ('pending', 'confirmed', 'cancelled', 'completed');

-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  phone text,
  language text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- User roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Bookings
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  property text not null,
  journey text,
  check_in date,
  check_out date,
  guests text,
  status public.booking_status not null default 'pending',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.bookings enable row level security;

-- Reviews
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  property text not null,
  rating int not null check (rating between 1 and 5),
  title text,
  body text not null,
  language text not null default 'en',
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;

-- AI Conversations & Messages
create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text,
  created_at timestamptz not null default now()
);
alter table public.ai_conversations enable row level security;

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  created_at timestamptz not null default now()
);
alter table public.ai_messages enable row level security;

-- Media assets (admin curation)
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  pixabay_id bigint,
  url text not null,
  thumb_url text,
  tags text,
  credit text,
  property text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.media_assets enable row level security;

-- Trigger: auto-create profile + assign default 'guest' role on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'guest')
  on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at trigger
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();
create trigger bookings_touch before update on public.bookings
  for each row execute function public.touch_updated_at();

-- RLS Policies

-- profiles
create policy "profiles self read" on public.profiles for select
  using (auth.uid() = id or public.has_role(auth.uid(), 'admin'));
create policy "profiles self update" on public.profiles for update
  using (auth.uid() = id);
create policy "profiles self insert" on public.profiles for insert
  with check (auth.uid() = id);

-- user_roles
create policy "roles self read" on public.user_roles for select
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "roles admin manage" on public.user_roles for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- bookings
create policy "bookings owner read" on public.bookings for select
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'staff'));
create policy "bookings owner insert" on public.bookings for insert
  with check (auth.uid() = user_id);
create policy "bookings owner update" on public.bookings for update
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "bookings admin delete" on public.bookings for delete
  using (public.has_role(auth.uid(), 'admin'));

-- reviews
create policy "reviews public read" on public.reviews for select
  using (published = true or auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "reviews owner insert" on public.reviews for insert
  with check (auth.uid() = user_id);
create policy "reviews owner update" on public.reviews for update
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "reviews admin delete" on public.reviews for delete
  using (public.has_role(auth.uid(), 'admin') or auth.uid() = user_id);

-- ai_conversations
create policy "ai conv owner read" on public.ai_conversations for select
  using (auth.uid() = user_id);
create policy "ai conv owner insert" on public.ai_conversations for insert
  with check (auth.uid() = user_id);
create policy "ai conv owner delete" on public.ai_conversations for delete
  using (auth.uid() = user_id);

-- ai_messages
create policy "ai msg owner read" on public.ai_messages for select
  using (exists (select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = auth.uid()));
create policy "ai msg owner insert" on public.ai_messages for insert
  with check (exists (select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = auth.uid()));

-- media_assets
create policy "media public read" on public.media_assets for select using (true);
create policy "media admin write" on public.media_assets for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
