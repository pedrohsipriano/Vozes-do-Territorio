import { supabase } from './supabase'
import { dataISO } from '../utils/datas'

// Indica se os eventos são compartilhados (Supabase) ou só locais (modo de teste)
export const modoOnline = Boolean(supabase)

// Chave usada no modo de teste (localStorage)
const CHAVE_STORAGE = 'vozes-do-territorio:eventos'

// ===== Conversão entre o formato do banco (snake_case) e o do app =====

// Linha do banco -> objeto usado nos componentes
function doBanco(linha) {
  return {
    id: linha.id,
    titulo: linha.titulo,
    descricao: linha.descricao ?? '',
    organizador: linha.organizador ?? '',
    data: linha.data,
    // O banco devolve "19:00:00"; o app usa só "19:00"
    horaInicio: linha.hora_inicio.slice(0, 5),
    horaFim: linha.hora_fim ? linha.hora_fim.slice(0, 5) : '',
    localNome: linha.local_nome,
    endereco: linha.endereco ?? '',
    categoria: linha.categoria,
    posicao: [linha.lat, linha.lng],
  }
}

// Objeto do app -> linha do banco
function paraBanco(evento) {
  return {
    titulo: evento.titulo,
    descricao: evento.descricao || null,
    organizador: evento.organizador || null,
    data: evento.data,
    hora_inicio: evento.horaInicio,
    hora_fim: evento.horaFim || null,
    local_nome: evento.localNome,
    endereco: evento.endereco || null,
    categoria: evento.categoria,
    lat: evento.posicao[0],
    lng: evento.posicao[1],
    gratuito: true,
  }
}

// ===== Modo de teste (localStorage) =====

function lerLocal() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_STORAGE)) ?? []
  } catch {
    return []
  }
}

function gravarLocal(eventos) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(eventos))
  } catch {
    // Sem armazenamento disponível: o evento vale só durante a sessão
  }
}

// ===== API pública do serviço =====

// Busca os eventos de hoje em diante
export async function listarEventos() {
  const hoje = dataISO()

  if (supabase) {
    const { data, error } = await supabase
      .from('eventos')
      .select('*')
      .gte('data', hoje)
      .order('data')
      .order('hora_inicio')
    if (error) throw error
    return data.map(doBanco)
  }

  return lerLocal().filter((e) => e.data >= hoje)
}

// Cadastra um novo evento e devolve o evento salvo (com id)
export async function criarEvento(evento) {
  if (supabase) {
    const { data, error } = await supabase.from('eventos').insert(paraBanco(evento)).select().single()
    if (error) throw error
    return doBanco(data)
  }

  const novo = { ...evento, id: Date.now() }
  gravarLocal([...lerLocal(), novo])
  return novo
}

// Escuta, em tempo real, eventos cadastrados por outras pessoas.
// Devolve uma função para cancelar a escuta.
export function ouvirNovosEventos(aoReceber) {
  if (!supabase) return () => {}

  const canal = supabase
    .channel('eventos-novos')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'eventos' }, (mudanca) =>
      aoReceber(doBanco(mudanca.new)),
    )
    .subscribe()

  return () => supabase.removeChannel(canal)
}
