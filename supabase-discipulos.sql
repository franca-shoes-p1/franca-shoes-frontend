-- Área de discípulos da Igreja Eco (igreja.eco.br). Só o servidor acessa estas tabelas.
-- Supabase -> SQL Editor -> New query -> cole TUDO -> Run. Pode rodar mais de uma vez.
-- Se você já rodou a primeira versão (com login do Supabase Auth), este arquivo também ajusta as tabelas.

create table if not exists public.igreja_perfis (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text,
  cidade text,
  estado text,
  whatsapp text,
  bio text,
  papel text not null default 'inscrito' check (papel in ('inscrito','discipulo','assistente','admin')),
  status text not null default 'ativo' check (status in ('ativo','suspenso')),
  quer_ser_discipulo boolean not null default false,
  visivel_no_quadro boolean not null default false,
  origem text default 'youtube',
  criado_em timestamptz not null default now(),
  aprovado_em timestamptz
);

-- Ajustes para o login próprio do site (senha guardada em hash, sem depender do Supabase Auth)
alter table public.igreja_perfis drop constraint if exists igreja_perfis_id_fkey;
alter table public.igreja_perfis alter column id set default gen_random_uuid();
alter table public.igreja_perfis add column if not exists senha_hash text;
alter table public.igreja_perfis add column if not exists ultimo_acesso timestamptz;
create unique index if not exists igreja_perfis_email_uq on public.igreja_perfis (lower(email));

drop trigger if exists igreja_on_auth_user_created on auth.users;
drop function if exists public.igreja_novo_usuario();

create table if not exists public.igreja_avisos (
  id bigint generated always as identity primary key,
  titulo text not null,
  texto text not null,
  so_discipulos boolean not null default false,
  fixado boolean not null default false,
  criado_em timestamptz not null default now()
);

create table if not exists public.igreja_mural (
  id bigint generated always as identity primary key,
  autor_id uuid not null references public.igreja_perfis(id) on delete cascade,
  texto text not null check (char_length(texto) between 1 and 1000),
  oculto boolean not null default false,
  criado_em timestamptz not null default now()
);
alter table public.igreja_mural alter column autor_id drop default;
create index if not exists igreja_mural_criado_idx on public.igreja_mural (criado_em desc);

-- Segurança: tudo passa pelo servidor do site. O navegador nunca acessa estas tabelas direto.
alter table public.igreja_perfis enable row level security;
alter table public.igreja_avisos enable row level security;
alter table public.igreja_mural enable row level security;
drop view if exists public.igreja_quadro;
revoke all on public.igreja_perfis from anon, authenticated;
revoke all on public.igreja_avisos from anon, authenticated;
revoke all on public.igreja_mural from anon, authenticated;
