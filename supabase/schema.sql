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

-- Tempo real: avisa os navegadores abertos quando um evento novo é cadastrado
alter publication supabase_realtime add table public.eventos;
