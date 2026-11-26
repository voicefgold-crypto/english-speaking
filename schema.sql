create table attempts(id uuid primary key, site text not null, class_no text not null, student_no text not null, name text not null, created_at timestamptz default now(), completed_at timestamptz, accuracy float8, fluency float8, expression float8, score float8);
create table responses(id bigint generated always as identity primary key, attempt_id uuid references attempts(id) on delete cascade, item_id text not null, phase text not null, level int, target text, transcript text, accuracy float8, fluency float8, expression float8, words jsonb, created_at timestamptz default now());
create unique index one_final on responses(attempt_id,item_id) where phase='final';
alter table attempts enable row level security;
alter table responses enable row level security;

alter table responses add column if not exists duration float8;
