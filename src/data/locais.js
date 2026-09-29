// Dados base do mapa "Vozes do Território"

// Centro aproximado do Distrito Federal e zoom inicial do mapa
export const CENTRO_DF = [-15.7801, -47.9292]
export const ZOOM_INICIAL = 11

// Categorias disponíveis (a chave "id" também é usada como classe CSS do marcador)
export const CATEGORIAS = [
  { id: 'teatro', nome: 'Teatro' },
  { id: 'museu', nome: 'Museu' },
  { id: 'centro-cultural', nome: 'Centro Cultural' },
  { id: 'musica', nome: 'Música' },
  { id: 'artesanato', nome: 'Artesanato / Feira' },
  { id: 'outro', nome: 'Outro' },
]

// Locais de exemplo para iniciar o mapa (coordenadas aproximadas)
export const LOCAIS_INICIAIS = [
  {
    id: 1,
    nome: 'Teatro Nacional Cláudio Santoro',
    categoria: 'teatro',
    regiao: 'Plano Piloto',
    descricao: 'Principal teatro de Brasília, projetado por Oscar Niemeyer.',
    posicao: [-15.7919, -47.8792],
  },
  {
    id: 2,
    nome: 'Museu Nacional da República',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    descricao: 'Museu de arte contemporânea no Eixo Monumental.',
    posicao: [-15.7962, -47.8783],
  },
  {
    id: 3,
    nome: 'Espaço Cultural Renato Russo',
    categoria: 'centro-cultural',
    regiao: 'Asa Sul',
    descricao: 'Espaço com teatro, galeria e oficinas na 508 Sul.',
    posicao: [-15.8105, -47.899],
  },
  {
    id: 4,
    nome: 'Casa do Cantador',
    categoria: 'musica',
    regiao: 'Ceilândia',
    descricao: 'Referência da cultura nordestina, repente e cordel no DF.',
    posicao: [-15.8195, -48.108],
  },
  {
    id: 5,
    nome: 'Feira da Torre de TV',
    categoria: 'artesanato',
    regiao: 'Plano Piloto',
    descricao: 'Feira de artesanato e gastronomia regional.',
    posicao: [-15.7905, -47.8925],
  },
]
