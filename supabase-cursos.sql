-- Escola da Igreja: pedidos e arquivos dos e-books. Cole tudo no Supabase (SQL Editor) e clique em Run.
create table if not exists public.cursos_pedidos (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  codigo text not null unique,
  chave text not null,
  nome text not null,
  email text not null,
  itens jsonb not null,
  total numeric(10,2) not null,
  status text not null default 'aguardando',
  mp_id text,
  pix_copiaecola text,
  pago_em timestamptz,
  enviando_em timestamptz,
  entregue_em timestamptz,
  baixado_em timestamptz,
  erro_envio text
);
create table if not exists public.cursos_arquivos (
  slug text primary key,
  nome text not null,
  base64 text not null,
  atualizado_em timestamptz not null default now()
);
-- Só o servidor do site (chave de serviço) lê e grava.
alter table public.cursos_pedidos enable row level security;
alter table public.cursos_arquivos enable row level security;
