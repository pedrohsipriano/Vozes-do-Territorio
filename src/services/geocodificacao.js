// Busca de endereços (geocodificação) usando o Nominatim, serviço gratuito do OpenStreetMap.
// Regras de uso: no máximo 1 busca por segundo e nada de busca a cada tecla digitada
// (por isso a busca só acontece ao clicar em "Buscar").
// https://operations.osmfoundation.org/policies/nominatim/

const URL_NOMINATIM = 'https://nominatim.openstreetmap.org/search'

// Retângulo que envolve o DF (oeste, norte, leste, sul): a busca fica restrita a ele
const LIMITES_DF = '-48.3,-15.4,-47.3,-16.1'

// Encurta o nome completo devolvido pelo serviço (ex.: "QNN 32, Guariroba, Ceilândia")
const encurtar = (nomeCompleto) => nomeCompleto.split(',').slice(0, 3).join(',')

// Procura um endereço no DF e devolve até 5 resultados { id, nome, posicao }
export async function buscarEndereco(texto) {
  const parametros = new URLSearchParams({
    q: texto,
    format: 'jsonv2',
    limit: '5',
    countrycodes: 'br',
    viewbox: LIMITES_DF,
    bounded: '1',
    'accept-language': 'pt-BR',
  })

  const resposta = await fetch(`${URL_NOMINATIM}?${parametros}`)
  if (!resposta.ok) throw new Error('Falha na busca de endereço')

  const resultados = await resposta.json()
  return resultados.map((r) => ({
    id: r.place_id,
    nome: encurtar(r.display_name),
    posicao: [Number(r.lat), Number(r.lon)],
  }))
}
