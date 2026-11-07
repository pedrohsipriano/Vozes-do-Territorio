import { supabase } from './supabase'
import { LOCAIS_INICIAIS } from '../data/locais'

// Indica se os locais cadastrados são compartilhados (Supabase) ou só locais (modo de teste)
export const modoOnline = Boolean(supabase)

// Chave usada no modo de teste (localStorage).
// É a mesma das versões anteriores, para não perder os locais já cadastrados no navegador.
const CHAVE_STORAGE = 'vozes-do-territorio:locais'

// Ids dos locais que vêm do código: eles não são guardados por este serviço
const IDS_INICIAIS = new Set(LOCAIS_INICIAIS.map((l) => l.id))

// ===== Conversão entre o formato do banco (snake_case) e o do app =====

// Linha do banco -> objeto usado nos componentes
function doBanco(linha) {
  return {
    // O prefixo evita conflito com os ids dos locais iniciais (7, 15, 16...),
    // já que o banco também numera a partir de 1
    id: `db-${linha.id}`,
    nome: linha.nome,
    categoria: linha.categoria,
    regiao: linha.regiao ?? '',
    endereco: linha.endereco ?? '',
    descricao: linha.descricao ?? '',
    posicao: [linha.lat, linha.lng],
  }
}

// Objeto do app -> linha do banco
function paraBanco(local) {
  return {
    nome: local.nome,
    categoria: local.categoria,
    regiao: local.regiao || null,
    endereco: local.endereco || null,
    descricao: local.descricao || null,
    lat: local.posicao[0],
    lng: local.posicao[1],
  }
}

// ===== Modo de teste (localStorage) =====

function lerLocal() {
  try {
    const salvos = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) ?? []
    // Versões antigas guardavam a lista inteira (inclusive os locais iniciais):
    // aqui ficam só os cadastrados pela pessoa
    return salvos.filter((l) => !IDS_INICIAIS.has(l.id))
  } catch {
    return []
  }
}

function gravarLocal(locais) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(locais))
  } catch {
    // Sem armazenamento disponível: o local vale só durante a sessão
  }
}

// ===== API pública do serviço =====

// Busca os locais cadastrados pela comunidade (os iniciais vêm de src/data/locais.js)
export async function listarLocais() {
  if (supabase) {
    const { data, error } = await supabase.from('locais').select('*').order('criado_em')
    if (error) throw error
    return data.map(doBanco)
  }

  return lerLocal()
}

// Cadastra um novo local e devolve o local salvo (com id)
export async function criarLocal(local) {
  if (supabase) {
    const { data, error } = await supabase.from('locais').insert(paraBanco(local)).select().single()
    if (error) throw error
    return doBanco(data)
  }

  const novo = { ...local, id: Date.now() }
  gravarLocal([...lerLocal(), novo])
  return novo
}

// Escuta, em tempo real, locais cadastrados por outras pessoas.
// Devolve uma função para cancelar a escuta.
export function ouvirNovosLocais(aoReceber) {
  if (!supabase) return () => {}

  const canal = supabase
    .channel('locais-novos')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'locais' }, (mudanca) =>
      aoReceber(doBanco(mudanca.new)),
    )
    .subscribe()

  return () => supabase.removeChannel(canal)
}
