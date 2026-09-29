// Dados base do mapa "Vozes do Território"

// Centro aproximado do Distrito Federal e zoom inicial do mapa
// (zoom 10 enquadra do Brazlândia a Planaltina)
export const CENTRO_DF = [-15.79, -47.93]
export const ZOOM_INICIAL = 10

// Categorias disponíveis (a chave "id" também é usada como classe CSS do marcador)
export const CATEGORIAS = [
  { id: 'hip-hop', nome: 'Hip Hop / Batalhas de Rima' },
  { id: 'saberes-populares', nome: 'Espaços Comunitários / Saberes Populares' },
  { id: 'ceu-direitos', nome: 'CEUs das Artes / Praças dos Direitos' },
  { id: 'esporte', nome: 'Esporte / Espaço Público' },
  { id: 'centro-olimpico', nome: 'Centros Olímpicos e Paralímpicos' },
  { id: 'educacao', nome: 'Educação e Extensão Cidadã' },
  { id: 'centro-cultural', nome: 'Centro Cultural' },
  { id: 'teatro', nome: 'Teatro' },
  { id: 'museu', nome: 'Museu' },
  { id: 'musica', nome: 'Música' },
  { id: 'artesanato', nome: 'Artesanato / Feira' },
  { id: 'outro', nome: 'Outro' },
]

// Locais de exemplo para iniciar o mapa.
// ATENÇÃO: as coordenadas são aproximadas (baseadas no endereço) e devem ser conferidas.
// Os ids não precisam estar em ordem, mas NÃO devem ser reaproveitados
// (o navegador usa o id para saber quais locais já foram salvos ou removidos).
export const LOCAIS_INICIAIS = [
  // ===== 🎤 Batalhas de Rima e Movimento Hip Hop (Ocupação Urbana) =====
  {
    id: 7,
    nome: 'Batalha do Museu (BDM)',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Pilotis da Biblioteca Nacional de Brasília, Setor Cultural Sul, Lote 2, Eixo Monumental',
    descricao: 'Ocupação direta do espaço hegemônico de poder pela cultura hip hop.',
    posicao: [-15.7972, -47.88],
  },
  {
    id: 15,
    nome: 'Batalha do Neurônio',
    categoria: 'hip-hop',
    regiao: 'Ceilândia',
    endereco: 'Praça do Cidadão, EQNM 18/20, Ceilândia Norte',
    descricao: 'Focada na "batalha do conhecimento": rimas sobre temas propostos.',
    // Mesmo local do Jovem de Expressão: levemente deslocado para os marcadores não se sobreporem
    posicao: [-15.8104, -48.1022],
  },
  {
    id: 16,
    nome: 'Batalha da Escada',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Teatro de Arena Honestino Guimarães, Campus Darcy Ribeiro (UnB), Asa Norte',
    descricao: 'Batalha de rima realizada no campus da Universidade de Brasília.',
    posicao: [-15.7625, -47.87],
  },
  {
    id: 17,
    nome: 'Batalha do Relógio',
    categoria: 'hip-hop',
    regiao: 'Taguatinga',
    endereco: 'Praça do Relógio, Centro de Taguatinga',
    descricao: 'Realizada em um dos pontos de maior circulação popular do DF.',
    posicao: [-15.8339, -48.0565],
  },
  {
    id: 18,
    nome: 'Batalha do Metrô',
    categoria: 'hip-hop',
    regiao: 'Samambaia',
    endereco: 'Estação de Metrô Samambaia Sul, QS 104, Samambaia Sul',
    descricao: 'Batalha de rima que ocupa o entorno da estação de metrô.',
    posicao: [-15.8745, -48.077],
  },
  {
    id: 19,
    nome: 'Batalha das Gurias (BDG)',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Praça Central do CONIC, Setor de Diversões Sul (SDS)',
    descricao: 'Protagonismo inteiramente feminino na cultura urbana.',
    posicao: [-15.7978, -47.8836],
  },
  {
    id: 20,
    nome: 'Sonora da Rua',
    categoria: 'hip-hop',
    regiao: 'Ceilândia',
    endereco: 'Praça da Quadra 10, Ceilândia',
    descricao: 'Encontro de cultura hip hop nas praças de Ceilândia.',
    posicao: [-15.815, -48.107],
  },

  // ===== 🎭 Espaços e Centros Culturais Comunitários (Resistência e Formação) =====
  {
    id: 6,
    nome: 'Programa Jovem de Expressão',
    categoria: 'saberes-populares',
    regiao: 'Ceilândia',
    endereco: 'Praça do Cidadão, EQNM 18/20, Ceilândia Norte',
    descricao:
      'Um dos projetos sociais e culturais de maior impacto no DF: polo de cultura urbana, formação de juventude e empreendedorismo periférico.',
    posicao: [-15.811, -48.103],
  },
  {
    id: 21,
    nome: 'Ocupação Cultural Mercado Sul Vive',
    categoria: 'saberes-populares',
    regiao: 'Taguatinga',
    endereco: 'QSB 12/13, Taguatinga Sul',
    descricao:
      'Beco transformado em polo autogestionado com maracatu, luteria, oficinas sustentáveis e coletivos de arte.',
    posicao: [-15.842, -48.048],
  },
  {
    id: 9,
    nome: 'Complexo Cultural de Samambaia (CCS)',
    categoria: 'centro-cultural',
    regiao: 'Samambaia',
    endereco: 'Quadra 301, Conjunto 05, Lote 01 (Centro Urbano), Samambaia Sul',
    descricao:
      'Importante equipamento público que ganha vida através da forte ocupação e participação da comunidade artística local.',
    posicao: [-15.876, -48.086],
  },
  {
    id: 22,
    nome: 'Complexo Cultural de Planaltina (CCP)',
    categoria: 'centro-cultural',
    regiao: 'Planaltina',
    endereco: 'Avenida Uberdan Cardoso, Setor Administrativo, Lote 02, Planaltina',
    descricao: 'Equipamento cultural público de referência em Planaltina.',
    posicao: [-15.62, -47.653],
  },
  {
    id: 4,
    nome: 'Casa do Cantador',
    categoria: 'saberes-populares',
    regiao: 'Ceilândia',
    endereco: 'QNN 32, Área Especial G, Ceilândia Sul',
    descricao:
      'Conhecida como o "Palácio da Poesia Nordestina". Foco na memória migrante nordestina e na literatura de cordel.',
    posicao: [-15.811, -48.116],
  },
  {
    id: 10,
    nome: 'Centro Cultural e Social Grito de Liberdade (Mestre Cobra)',
    categoria: 'saberes-populares',
    regiao: 'Riacho Fundo I',
    endereco: 'QS 10, Conjunto 5/A, Casa 13, Riacho Fundo I',
    descricao: 'Tradição viva da capoeira e da cultura afro-brasileira.',
    posicao: [-15.883, -48.018],
  },
  {
    id: 11,
    nome: 'Instituto Cultural Black Spin Breakers',
    categoria: 'hip-hop',
    regiao: 'Brazlândia',
    endereco: 'Quadra 04, Lote 07, Setor Norte, Brazlândia',
    descricao: 'Foco em breakdance e cultura DJ.',
    posicao: [-15.669, -48.199],
  },
  {
    id: 23,
    nome: 'Coletivo Casa Moringa',
    categoria: 'saberes-populares',
    regiao: 'Taguatinga',
    endereco: 'QI 25, Setor Industrial, Taguatinga',
    descricao: 'Valorização de tradições populares, como cavalo-marinho e forró.',
    posicao: [-15.815, -48.072],
  },

  // ===== 🏛️ CEUs das Artes e Praças dos Direitos =====
  {
    id: 24,
    nome: 'CEU das Artes Recanto das Emas',
    categoria: 'ceu-direitos',
    regiao: 'Recanto das Emas',
    endereco: 'Quadra 113, Lote 09, Recanto das Emas',
    descricao: 'Equipamento estatal que funciona graças à forte apropriação da comunidade local.',
    posicao: [-15.904, -48.056],
  },
  {
    id: 25,
    nome: 'CEU das Artes Ceilândia Norte (QNM 28)',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'QNM 28, Área Especial, Ceilândia Norte',
    descricao: 'Um dos dois polos do CEU das Artes de Ceilândia Norte.',
    posicao: [-15.8, -48.103],
  },
  {
    id: 26,
    nome: 'CEU das Artes Ceilândia Norte (QRN 02)',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'QRN 02, Área Especial, Ceilândia Norte',
    descricao: 'Um dos dois polos do CEU das Artes de Ceilândia Norte.',
    posicao: [-15.795, -48.116],
  },
  {
    id: 27,
    nome: 'Praça dos Direitos Ceilândia',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'Setor N, QNN 13, Ceilândia',
    descricao: 'Equipamento público apropriado pela comunidade e por agentes culturais locais.',
    posicao: [-15.813, -48.115],
  },
  {
    id: 28,
    nome: 'Praça dos Direitos Itapoã',
    categoria: 'ceu-direitos',
    regiao: 'Itapoã',
    endereco: 'Quadra 203, Itapoã',
    descricao: 'Equipamento público apropriado pela comunidade e por agentes culturais locais.',
    posicao: [-15.748, -47.768],
  },

  // ===== 🛹 Esporte e Ocupação do Espaço Público (Praças e Pistas) =====
  {
    id: 8,
    nome: 'Praça do Trabalhador',
    categoria: 'esporte',
    regiao: 'Ceilândia',
    endereco: 'Setor M, QNM 19, Conjunto B, Ceilândia',
    descricao:
      'Ponto de festivais massivos de rap e hip hop, como o Festival Elemento em Movimento, e de encontros de rima.',
    posicao: [-15.82, -48.101],
  },
  {
    id: 12,
    nome: 'Skate Parque Recanto das Emas',
    categoria: 'esporte',
    regiao: 'Recanto das Emas',
    endereco: 'Quadra 300, S/N (Centro Urbano), Recanto das Emas',
    descricao:
      'Considerada a maior pista do DF, é um ponto de encontro vital para a juventude e o esporte comunitário.',
    posicao: [-15.912, -48.062],
  },
  {
    id: 29,
    nome: 'Pista de Skate do CAVE',
    categoria: 'esporte',
    regiao: 'Guará',
    endereco: 'Área Especial do CAVE (próximo à QE 15/17), Guará II',
    descricao: 'Um dos berços históricos e mais tradicionais do esporte de rua no DF.',
    posicao: [-15.828, -47.977],
  },
  {
    id: 13,
    nome: 'Praça da Juventude',
    categoria: 'esporte',
    regiao: 'Ceilândia',
    endereco: 'Setor N, QNN 22, Conjunto B, Ceilândia',
    descricao: 'Pista de skate e quadras. Espaço focado no esporte amador e na apropriação coletiva do lazer.',
    posicao: [-15.806, -48.113],
  },
  {
    id: 14,
    nome: 'Praça da Bíblia',
    categoria: 'esporte',
    regiao: 'Ceilândia',
    endereco: 'Setor P, QNP 19, Ceilândia',
    descricao: 'Muito usada para ensaios de dança, batalhas locais, feiras e manifestações populares.',
    posicao: [-15.841, -48.111],
  },
  {
    id: 30,
    nome: 'Pista de Skate do Deck Sul',
    categoria: 'esporte',
    regiao: 'Plano Piloto',
    endereco: 'Via L4 Sul (Avenida das Nações), Setor de Clubes Esportivos Sul',
    descricao:
      'Apesar de estar em área nobre, é fortemente ocupada por jovens de todas as RAs, criando um ponto inter-regional de convergência cultural.',
    posicao: [-15.829, -47.853],
  },

  // ===== 🏅 Centros Olímpicos e Paralímpicos (Esporte e Inclusão) =====
  {
    id: 31,
    nome: 'Centro Olímpico do Setor O',
    categoria: 'centro-olimpico',
    regiao: 'Ceilândia',
    endereco: 'Setor O, QNO 9, Ceilândia',
    descricao:
      'Oferece esporte gratuito e é ponto de socialização contínua fora do eixo central do Plano Piloto. Foca no desenvolvimento social por meio da cultura corporal e da convivência.',
    posicao: [-15.803, -48.13],
  },
  {
    id: 32,
    nome: 'Centro Olímpico Parque da Vaquejada',
    categoria: 'centro-olimpico',
    regiao: 'Sol Nascente/Pôr do Sol',
    endereco: 'QNP 21, Área Especial, s/n, Setor P Norte, Sol Nascente/Pôr do Sol',
    descricao:
      'Complementa o atendimento à região do Sol Nascente e Pôr do Sol. Essencial para criar oportunidades, promovendo a união dos jovens por meio do esporte amador.',
    posicao: [-15.842, -48.125],
  },
  {
    id: 33,
    nome: 'Centro Olímpico da Estrutural',
    categoria: 'centro-olimpico',
    regiao: 'SCIA/Estrutural',
    endereco: 'SCIA (Setor Complementar de Indústria e Abastecimento)',
    descricao:
      'Uma das áreas públicas mais importantes para o esporte na região, compensando carências históricas de urbanização. Ponto de convergência comunitária em um território desafiador.',
    posicao: [-15.784, -47.996],
  },
  {
    id: 34,
    nome: 'Centro Olímpico de São Sebastião',
    categoria: 'centro-olimpico',
    regiao: 'São Sebastião',
    endereco: 'Quadra 2, São Sebastião',
    descricao:
      'Garante a democratização do esporte no leste do DF. Promove a ocupação positiva do espaço público e sedia torneios que movimentam a RA inteira.',
    posicao: [-15.903, -47.778],
  },

  // ===== 📚 Educação e Extensão Cidadã (Escolas Parque e IFBs) =====
  {
    id: 35,
    nome: 'Escola Parque Anísio Teixeira de Ceilândia',
    categoria: 'educacao',
    regiao: 'Ceilândia',
    endereco: 'Ceilândia (CEP 72215-270)',
    descricao:
      'Símbolo da resistência do direito à educação integral, artística e cidadã na maior RA do DF. Um laboratório formador de novos intelectuais locais e artistas.',
    posicao: [-15.823, -48.11],
  },
  {
    // Unifica os dois registros do mesmo complexo ("EP da Natureza e Esporte" e "EPNE")
    id: 36,
    nome: 'EPNE - Escola Parque da Natureza e Esporte',
    categoria: 'educacao',
    regiao: 'Núcleo Bandeirante',
    endereco: 'Avenida Central, Lote 19, Núcleo Bandeirante',
    descricao:
      'Atividades esportivas e de lazer voltadas para a sustentabilidade. Polo de saúde e integração social comunitária, ponto focal da movimentação de jovens por meio das práticas corporais.',
    posicao: [-15.87, -47.967],
  },

  // ----- As Históricas Escolas Parque do Plano Piloto -----
  // Laboratório original de Anísio Teixeira: arte e esporte tão essenciais
  // quanto a matemática no letramento integral dos jovens.
  {
    id: 37,
    nome: 'Escola Parque 308 Sul',
    categoria: 'educacao',
    regiao: 'Asa Sul',
    endereco: 'SHCS EQS 307/308, Asa Sul',
    descricao:
      'A mais clássica do DF: inaugurada em 1960 com Brasília, pioneira do modelo pedagógico de arquitetura aberta. Tombada como patrimônio histórico e cultural.',
    posicao: [-15.8138, -47.9018],
  },
  {
    id: 38,
    nome: 'Escola Parque 210/211 Sul',
    categoria: 'educacao',
    regiao: 'Asa Sul',
    endereco: 'SHCS EQS 210/211, Asa Sul',
    descricao:
      'Focada nas artes visuais e cênicas. Estimula o envolvimento da vizinhança nas praças e ateliês de arte, fortalecendo a apropriação comunitária do lugar.',
    posicao: [-15.8205, -47.8915],
  },
  {
    id: 39,
    nome: 'Escola Parque 313/314 Sul',
    categoria: 'educacao',
    regiao: 'Asa Sul',
    endereco: 'SHCS EQS 313/314, Asa Sul',
    descricao:
      'Encerra o cinturão das superquadras do final da Asa Sul. Recebe estudantes no contraturno, com foco em teatro e artes plásticas.',
    posicao: [-15.8285, -47.9175],
  },
  {
    id: 40,
    nome: 'Escola Parque 210/211 Norte',
    categoria: 'educacao',
    regiao: 'Asa Norte',
    endereco: 'SHCN SQN 210/211, Asa Norte',
    descricao:
      'Grande centro criativo e esportivo da ponta norte do Plano Piloto. Fortalece esporte, música e letramento corporal no cotidiano da juventude escolar.',
    posicao: [-15.764, -47.883],
  },
  {
    id: 41,
    nome: 'Escola Parque 303/304 Norte',
    categoria: 'educacao',
    regiao: 'Asa Norte',
    endereco: 'SHCN EQN 303/304, Asa Norte',
    descricao:
      'Pilar na formação social e promoção da saúde comunitária no miolo da Asa Norte. Concentra práticas de dança, artes e convivência.',
    posicao: [-15.7815, -47.886],
  },

  // ===== Equipamentos do Plano Piloto =====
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
    id: 5,
    nome: 'Feira da Torre de TV',
    categoria: 'artesanato',
    regiao: 'Plano Piloto',
    descricao: 'Feira de artesanato e gastronomia regional.',
    posicao: [-15.7905, -47.8925],
  },
]
