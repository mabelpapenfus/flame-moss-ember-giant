alter table profile add column if not exists avatar text;

create table if not exists source_health (
  url_key text primary key,
  status text not null,
  http_status integer,
  checked_at bigint not null
);
