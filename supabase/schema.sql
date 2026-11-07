-- =============================================================
-- Vozes do Território — estrutura do banco no Supabase
-- Cole este script em: Supabase > SQL Editor > New query > Run
-- =============================================================

-- Tabela de eventos gratuitos divulgados pela comunidade
create table if not exists public.eventos (
  id           bigint generated always as identity primary key,
  titulo       text not null check (char_length(titulo) between 3 and 120),
  descricao    text check (char_length(descricao) <= 1000),
  organizador  text check (char_length(organizador) <= 120),
  data         date not null,
  hora_inicio  time not null,
  hora_fim     time,
  local_nome   text not null,
  endereco     text check (char_length(endereco) <= 200),
  categoria    text not null,
  -- Coordenadas restritas à região do DF
  lat          double precision not null check (lat between -16.1 and -15.4),
  lng          double precision not null check (lng between -48.3 and -47.3),
  -- A agenda aceita apenas eventos gratuitos
  gratuito     boolean not null default true check (gratuito),
  criado_em    timestamptz not null default now()
);

-- Atualização: quem já tinha criado a tabela antes do campo "endereco" ganha a coluna aqui
alter table public.eventos add column if not exists endereco text check (char_length(endereco) <= 200);

-- Segurança (RLS): qualquer pessoa pode LER e CADASTRAR,
-- mas ninguém pode editar ou apagar pelo site (só pelo painel do Supabase)
alter table public.eventos enable row level security;

drop policy if exists "Qualquer pessoa pode ver eventos" on public.eventos;
create policy "Qualquer pessoa pode ver eventos"
  on public.eventos for select
  to anon, authenticated
  using (true);

drop policy if exists "Qualquer pessoa pode divulgar eventos gratuitos" on public.eventos;
create policy "Qualquer pessoa pode divulgar eventos gratuitos"
  on public.eventos for insert
  to anon, authenticated
  with check (gratuito and data >= current_date);

-- Permissões básicas da API (o RLS acima é quem decide o que cada um pode fazer)
grant select, insert on public.eventos to anon, authenticated;

-- =============================================================
-- Locais culturais cadastrados pela comunidade
-- (os locais iniciais ficam no código, em src/data/locais.js)
-- =============================================================
create table if not exists public.locais (
  id          bigint generated always as identity primary key,
  nome        text not null check (char_length(nome) between 3 and 120),
  categoria   text not null,
  regiao      text check (char_length(regiao) <= 80),
  endereco    text check (char_length(endereco) <= 200),
  descricao   text check (char_length(descricao) <= 1000),
  -- Coordenadas restritas à região do DF
  lat         double precision not null check (lat between -16.1 and -15.4),
  lng         double precision not null check (lng between -48.3 and -47.3),
  criado_em   timestamptz not null default now()
);

-- Segurança (RLS): qualquer pessoa pode LER e CADASTRAR,
-- mas ninguém pode editar ou apagar pelo site (só pelo painel do Supabase)
alter table public.locais enable row level security;

drop policy if exists "Qualquer pessoa pode ver locais" on public.locais;
create policy "Qualquer pessoa pode ver locais"
  on public.locais for select
  to anon, authenticated
  using (true);

drop policy if exists "Qualquer pessoa pode cadastrar locais" on public.locais;
create policy "Qualquer pessoa pode cadastrar locais"
  on public.locais for insert
  to anon, authenticated
  with check (true);

grant select, insert on public.locais to anon, authenticated;

-- =============================================================
-- Tempo real: avisa os navegadores abertos quando um evento ou local novo é cadastrado.
-- O "if not exists" permite rodar o script de novo sem erro.
-- =============================================================
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'eventos'
  ) then
    alter publication supabase_realtime add table public.eventos;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'locais'
  ) then
    alter publication supabase_realtime add table public.locais;
  end if;
end $$;
