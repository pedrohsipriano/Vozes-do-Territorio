// Funções auxiliares de data/hora usadas na agenda de eventos.
// As datas são trabalhadas como texto "AAAA-MM-DD" e as horas como "HH:MM",
// o que permite comparar direto com < e > (ordem alfabética = ordem cronológica).

// Data no formato AAAA-MM-DD usando o fuso do navegador
export function dataISO(data = new Date()) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

// Data de hoje somada de "dias" (ex.: somarDias(7) = daqui a uma semana)
export function somarDias(dias) {
  const data = new Date()
  data.setDate(data.getDate() + dias)
  return dataISO(data)
}

// Hora atual no formato HH:MM
const horaAtual = () => new Date().toTimeString().slice(0, 5)

// Verifica se o evento está acontecendo agora
// (sem hora de término, considera que vai até o fim do dia)
export function estaAoVivo(evento) {
  if (evento.data !== dataISO()) return false
  const agora = horaAtual()
  return evento.horaInicio <= agora && agora <= (evento.horaFim || '23:59')
}

// Filtra os eventos pelo período escolhido: "hoje", "semana" ou "todos" (próximos)
export function filtrarPorPeriodo(eventos, periodo) {
  const hoje = dataISO()
  if (periodo === 'hoje') return eventos.filter((e) => e.data === hoje)
  if (periodo === 'semana') {
    const limite = somarDias(7)
    return eventos.filter((e) => e.data >= hoje && e.data <= limite)
  }
  return eventos.filter((e) => e.data >= hoje)
}

// Ordena por data e depois por horário de início
export function ordenarEventos(eventos) {
  return [...eventos].sort((a, b) =>
    `${a.data} ${a.horaInicio}`.localeCompare(`${b.data} ${b.horaInicio}`),
  )
}

// Texto amigável da data: "Hoje", "Amanhã" ou "DD/MM"
export function formatarData(iso) {
  if (iso === dataISO()) return 'Hoje'
  if (iso === somarDias(1)) return 'Amanhã'
  const [, mes, dia] = iso.split('-')
  return `${dia}/${mes}`
}

// Texto do horário: "19:00" ou "19:00–22:00"
export const formatarHorario = (e) => (e.horaFim ? `${e.horaInicio}–${e.horaFim}` : e.horaInicio)
