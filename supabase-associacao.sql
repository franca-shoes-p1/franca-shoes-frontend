-- Inscrições para a associação (igreja.eco.br/associacao). Só o servidor acessa esta tabela.
-- Supabase -> SQL Editor -> New query -> cole TUDO -> Run. Pode rodar mais de uma vez.
create table if not exists public.associacao_candidatos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null unique,
  estado text not null check (estado in ('AC','AM','AP','PA','RO','RR','TO')),
  municipio text not null,
  localidade text,
  areas text[] not null default '{}',
  internet text,
  mensagem text,
  como_soube text,
  maior_de_idade boolean not null check (maior_de_idade),
  consentimento_em timestamptz not null default now(),
  etapa text not null default 'novo'
    check (etapa in ('novo','conversa','reuniao','experiencia','associado','encerrado')),
  anotacoes text,
  criado_em timestamptz not null default now()
);
-- RLS ligado e sem nenhuma política: a chave pública não lê nem grava nada aqui.
alter table public.associacao_candidatos enable row level security;
revoke all on public.associacao_candidatos from anon, authenticated;
