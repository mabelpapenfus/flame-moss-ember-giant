create table if not exists profile (
  user_id text primary key references "user" ("id") on delete cascade,
  bio text not null default '',
  role text not null default 'member'
);

create table if not exists shelf (
  user_id text primary key references "user" ("id") on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists reset_link (
  email text primary key,
  url text not null,
  token text not null,
  created_at bigint not null
);
