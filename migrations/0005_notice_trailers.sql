create table if not exists house_notice (
  id text primary key,
  visible boolean not null default true,
  body text not null,
  updated_at timestamptz not null default now()
);

create table if not exists trailer_cache (
  title_key text primary key,
  video_id text,
  checked_at bigint not null
);
