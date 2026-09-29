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
  { id: 'educacao', nome: 'Educação e Extensão Cidadã' },
  { id: 'natureza', nome: 'Natureza e Meio Ambiente' },
  { id: 'centro-cultural', nome: 'Centro Cultural' },
  { id: 'teatro', nome: 'Teatro' },
  { id: 'museu', nome: 'Museu' },
  { id: 'musica', nome: 'Música' },
  { id: 'artesanato', nome: 'Artesanato / Feira' },
  { id: 'outro', nome: 'Outro' },
]

// Locais de exemplo para iniciar o mapa.
// As coordenadas foram conferidas no OpenStreetMap (Nominatim) em 29/09/2026.
// Locais com "aproximado: true" não puderam ser confirmados e mostram um aviso no mapa.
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
    posicao: [-15.7967, -47.8803],
  },
  {
    id: 15,
    nome: 'Batalha do Neurônio',
    categoria: 'hip-hop',
    regiao: 'Ceilândia',
    endereco: 'Praça do Cidadão, EQNM 18/20, Ceilândia Norte',
    descricao: 'Focada na "batalha do conhecimento": rimas sobre temas propostos.',
    // Mesmo local do Jovem de Expressão: levemente deslocado para os marcadores não se sobreporem
    posicao: [-15.8122, -48.1023],
  },
  {
    id: 16,
    nome: 'Batalha da Escada',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Teatro de Arena Honestino Guimarães, Campus Darcy Ribeiro (UnB), Asa Norte',
    descricao: 'Batalha de rima realizada no campus da Universidade de Brasília.',
    posicao: [-15.7632, -47.8696],
  },
  {
    id: 17,
    nome: 'Batalha do Relógio',
    categoria: 'hip-hop',
    regiao: 'Taguatinga',
    endereco: 'Praça do Relógio, Centro de Taguatinga',
    descricao: 'Realizada em um dos pontos de maior circulação popular do DF.',
    posicao: [-15.8333, -48.0563],
  },
  {
    id: 18,
    nome: 'Batalha do Metrô',
    categoria: 'hip-hop',
    regiao: 'Samambaia',
    endereco: 'Estação de Metrô Samambaia Sul, QS 104, Samambaia Sul',
    descricao: 'Batalha de rima que ocupa o entorno da estação de metrô.',
    posicao: [-15.869, -48.0716],
  },
  {
    id: 19,
    nome: 'Batalha das Gurias (BDG)',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Praça Central do CONIC, Setor de Diversões Sul (SDS)',
    descricao: 'Protagonismo inteiramente feminino na cultura urbana.',
    posicao: [-15.7961, -47.8845],
  },
  {
    id: 20,
    nome: 'Sonora da Rua',
    categoria: 'hip-hop',
    regiao: 'Ceilândia',
    endereco: 'Praça da Quadra 10, Ceilândia',
    descricao: 'Encontro de cultura hip hop nas praças de Ceilândia.',
    posicao: [-15.815, -48.107],
    aproximado: true,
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
    posicao: [-15.8126, -48.1027],
  },
  {
    id: 21,
    nome: 'Ocupação Cultural Mercado Sul Vive',
    categoria: 'saberes-populares',
    regiao: 'Taguatinga',
    endereco: 'QSB 12/13, Taguatinga Sul',
    descricao:
      'Beco transformado em polo autogestionado com maracatu, luteria, oficinas sustentáveis e coletivos de arte.',
    posicao: [-15.8407, -48.0541],
  },
  {
    id: 9,
    nome: 'Complexo Cultural de Samambaia (CCS)',
    categoria: 'centro-cultural',
    regiao: 'Samambaia',
    endereco: 'Quadra 301, Conjunto 05, Lote 01 (Centro Urbano), Samambaia Sul',
    descricao:
      'Importante equipamento público que ganha vida através da forte ocupação e participação da comunidade artística local.',
    posicao: [-15.8801, -48.0912],
  },
  {
    id: 22,
    nome: 'Complexo Cultural de Planaltina (CCP)',
    categoria: 'centro-cultural',
    regiao: 'Planaltina',
    endereco: 'Avenida Uberdan Cardoso, Setor Administrativo, Lote 02, Planaltina',
    descricao: 'Equipamento cultural público de referência em Planaltina.',
    posicao: [-15.6172, -47.6516],
  },
  {
    id: 4,
    nome: 'Casa do Cantador',
    categoria: 'saberes-populares',
    regiao: 'Ceilândia',
    endereco: 'QNN 32, Área Especial G, Ceilândia Sul',
    descricao:
      'Conhecida como o "Palácio da Poesia Nordestina". Foco na memória migrante nordestina e na literatura de cordel.',
    posicao: [-15.84, -48.1085],
  },
  {
    id: 10,
    nome: 'Centro Cultural e Social Grito de Liberdade (Mestre Cobra)',
    categoria: 'saberes-populares',
    regiao: 'Riacho Fundo I',
    endereco: 'QS 10, Conjunto 5/A, Casa 13, Riacho Fundo I',
    descricao: 'Tradição viva da capoeira e da cultura afro-brasileira.',
    posicao: [-15.883, -48.018],
    aproximado: true,
  },
  {
    id: 11,
    nome: 'Instituto Cultural Black Spin Breakers',
    categoria: 'hip-hop',
    regiao: 'Brazlândia',
    endereco: 'Quadra 04, Lote 07, Setor Norte, Brazlândia',
    descricao: 'Foco em breakdance e cultura DJ.',
    posicao: [-15.677, -48.1935],
    aproximado: true,
  },
  {
    id: 23,
    nome: 'Coletivo Casa Moringa',
    categoria: 'saberes-populares',
    regiao: 'Taguatinga',
    endereco: 'QI 25, Setor Industrial, Taguatinga',
    descricao: 'Valorização de tradições populares, como cavalo-marinho e forró.',
    posicao: [-15.812, -48.0791],
  },

  // ===== 🏛️ CEUs das Artes e Praças dos Direitos =====
  {
    id: 24,
    nome: 'CEU das Artes Recanto das Emas',
    categoria: 'ceu-direitos',
    regiao: 'Recanto das Emas',
    endereco: 'Quadra 113, Lote 09, Recanto das Emas',
    descricao: 'Equipamento estatal que funciona graças à forte apropriação da comunidade local.',
    posicao: [-15.9203, -48.103],
  },
  {
    id: 25,
    nome: 'CEU das Artes Ceilândia Norte (QNM 28)',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'QNM 28, Área Especial, Ceilândia Norte',
    descricao: 'Um dos dois polos do CEU das Artes de Ceilândia Norte.',
    posicao: [-15.8, -48.103],
    aproximado: true,
  },
  {
    id: 26,
    nome: 'CEU das Artes Ceilândia Norte (QRN 02)',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'QRN 02, Área Especial, Ceilândia Norte',
    descricao: 'Um dos dois polos do CEU das Artes de Ceilândia Norte.',
    posicao: [-15.795, -48.116],
    aproximado: true,
  },
  {
    id: 27,
    nome: 'Praça dos Direitos Ceilândia',
    categoria: 'ceu-direitos',
    regiao: 'Ceilândia',
    endereco: 'Setor N, QNN 13, Ceilândia',
    descricao: 'Equipamento público apropriado pela comunidade e por agentes culturais locais.',
    posicao: [-15.8118, -48.1187],
  },
  {
    id: 28,
    nome: 'Praça dos Direitos Itapoã',
    categoria: 'ceu-direitos',
    regiao: 'Itapoã',
    endereco: 'Quadra 203, Itapoã',
    descricao: 'Equipamento público apropriado pela comunidade e por agentes culturais locais.',
    posicao: [-15.748, -47.768],
    aproximado: true,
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
    posicao: [-15.8228, -48.1002],
  },
  {
    id: 12,
    nome: 'Skate Parque Recanto das Emas',
    categoria: 'esporte',
    regiao: 'Recanto das Emas',
    endereco: 'Quadra 300, S/N (Centro Urbano), Recanto das Emas',
    descricao:
      'Considerada a maior pista do DF, é um ponto de encontro vital para a juventude e o esporte comunitário.',
    posicao: [-15.905, -48.0752],
  },
  {
    id: 29,
    nome: 'Pista de Skate do CAVE',
    categoria: 'esporte',
    regiao: 'Guará',
    endereco: 'Área Especial do CAVE (próximo à QE 15/17), Guará II',
    descricao: 'Um dos berços históricos e mais tradicionais do esporte de rua no DF.',
    posicao: [-15.8264, -47.9723],
  },
  {
    id: 13,
    nome: 'Praça da Juventude',
    categoria: 'esporte',
    regiao: 'Ceilândia',
    endereco: 'Setor N, QNN 22, Conjunto B, Ceilândia',
    descricao:
      'Pista de skate e quadras focadas no esporte amador. Seus pisos lisos são tradicionalmente usados pelas crews locais de breaking (herdeiras dos históricos DF Zulu Breakers) para treinos e batalhas.',
    posicao: [-15.8336, -48.1099],
  },
  {
    id: 14,
    nome: 'Praça da Bíblia',
    categoria: 'esporte',
    regiao: 'Ceilândia',
    endereco: 'Setor P, QNP 19, Ceilândia',
    descricao: 'Muito usada para ensaios de dança, batalhas locais, feiras e manifestações populares.',
    posicao: [-15.8056, -48.1351],
  },
  {
    id: 30,
    nome: 'Pista de Skate do Deck Sul',
    categoria: 'esporte',
    regiao: 'Plano Piloto',
    // O OpenStreetMap localiza o Deck Sul no final do Eixão Sul (e não na L4 Sul)
    endereco: 'Deck Sul, final do Eixo Rodoviário Sul, Asa Sul',
    descricao:
      'Apesar de estar em área nobre, é fortemente ocupada por jovens de todas as RAs, criando um ponto inter-regional de convergência cultural.',
    posicao: [-15.838, -47.9018],
  },

  // ===== 🏅 Centros Olímpicos e Paralímpicos (Esporte e Inclusão) =====
  {
    id: 31,
    nome: 'Centro Olímpico do Setor O',
    categoria: 'educacao',
    regiao: 'Ceilândia',
    endereco: 'Setor O, QNO 9, Ceilândia',
    descricao:
      'Oferece esporte gratuito e é ponto de socialização contínua fora do eixo central do Plano Piloto. Foca no desenvolvimento social por meio da cultura corporal e da convivência.',
    posicao: [-15.8015, -48.1258],
  },
  {
    id: 32,
    nome: 'Centro Olímpico Parque da Vaquejada',
    categoria: 'educacao',
    regiao: 'Sol Nascente/Pôr do Sol',
    endereco: 'QNP 21, Área Especial, s/n, Setor P Norte, Sol Nascente/Pôr do Sol',
    descricao:
      'Complementa o atendimento à região do Sol Nascente e Pôr do Sol. Essencial para criar oportunidades, promovendo a união dos jovens por meio do esporte amador.',
    posicao: [-15.8104, -48.138],
  },
  {
    id: 33,
    nome: 'Centro Olímpico da Estrutural',
    categoria: 'educacao',
    regiao: 'SCIA/Estrutural',
    endereco: 'SCIA (Setor Complementar de Indústria e Abastecimento)',
    descricao:
      'Uma das áreas públicas mais importantes para o esporte na região, compensando carências históricas de urbanização. Ponto de convergência comunitária em um território desafiador.',
    posicao: [-15.778, -47.9923],
  },
  {
    id: 34,
    nome: 'Centro Olímpico de São Sebastião',
    categoria: 'educacao',
    regiao: 'São Sebastião',
    endereco: 'Quadra 2, São Sebastião',
    descricao:
      'Garante a democratização do esporte no leste do DF. Promove a ocupação positiva do espaço público e sedia torneios que movimentam a RA inteira.',
    posicao: [-15.8914, -47.7815],
  },

  // ===== 📚 Educação e Extensão Cidadã (Escolas Parque e IFBs) =====
  {
    id: 35,
    nome: 'Escola Parque Anísio Teixeira de Ceilândia',
    categoria: 'educacao',
    regiao: 'Ceilândia',
    endereco: 'QNM 27, Ceilândia Sul (CEP 72215-270)',
    descricao:
      'Símbolo da resistência do direito à educação integral, artística e cidadã na maior RA do DF. Um laboratório formador de novos intelectuais locais e artistas.',
    posicao: [-15.8183, -48.0946],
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
    posicao: [-15.8687, -47.965],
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
    posicao: [-15.8127, -47.9047],
  },
  {
    id: 38,
    nome: 'Escola Parque 210/211 Sul',
    categoria: 'educacao',
    regiao: 'Asa Sul',
    endereco: 'SHCS EQS 210/211, Asa Sul',
    descricao:
      'Focada nas artes visuais e cênicas. Estimula o envolvimento da vizinhança nas praças e ateliês de arte, fortalecendo a apropriação comunitária do lugar.',
    posicao: [-15.825, -47.9079],
  },
  {
    id: 39,
    nome: 'Escola Parque 313/314 Sul',
    categoria: 'educacao',
    regiao: 'Asa Sul',
    endereco: 'SHCS EQS 313/314, Asa Sul',
    descricao:
      'Encerra o cinturão das superquadras do final da Asa Sul. Recebe estudantes no contraturno, com foco em teatro e artes plásticas.',
    posicao: [-15.8245, -47.9207],
  },
  {
    id: 40,
    nome: 'Escola Parque 210/211 Norte',
    categoria: 'educacao',
    regiao: 'Asa Norte',
    endereco: 'SHCN SQN 210/211, Asa Norte',
    descricao:
      'Grande centro criativo e esportivo da ponta norte do Plano Piloto. Fortalece esporte, música e letramento corporal no cotidiano da juventude escolar.',
    posicao: [-15.7543, -47.884],
  },
  {
    id: 41,
    nome: 'Escola Parque 303/304 Norte',
    categoria: 'educacao',
    regiao: 'Asa Norte',
    endereco: 'SHCN EQN 303/304, Asa Norte',
    descricao:
      'Pilar na formação social e promoção da saúde comunitária no miolo da Asa Norte. Concentra práticas de dança, artes e convivência.',
    posicao: [-15.7775, -47.8863],
  },

  // ===== ✊🏾 Focos de Resistência e Cultura Popular =====
  {
    id: 42,
    nome: 'Casa Akotirene',
    categoria: 'saberes-populares',
    regiao: 'Ceilândia',
    endereco: 'QNN 23, Conjunto J, Setor de Oficinas, Ceilândia',
    descricao:
      'Quilombo urbano e ponto de convergência do feminismo negro e da cultura periférica. Sedia debates, oficinas e feiras de empreendedorismo, valorizando a ancestralidade.',
    posicao: [-15.8062, -48.1246],
  },
  {
    id: 43,
    nome: 'Memorial Bumba-Meu-Boi do Seu Teodoro',
    categoria: 'saberes-populares',
    regiao: 'Sobradinho',
    endereco: 'Avenida Contorno, Quadra 15, Área Especial 2, Sobradinho',
    descricao:
      'Santuário da cultura popular nordestina e maranhense no DF, onde resistem o Tambor de Crioula e o Bumba-meu-boi. Reconhecido como Patrimônio Cultural Imaterial.',
    posicao: [-15.6446, -47.7799],
  },
  {
    id: 44,
    nome: 'CEDEP - Centro de Cultura e Desenvolvimento do Paranoá',
    categoria: 'saberes-populares',
    regiao: 'Paranoá',
    endereco: 'Quadra 09, Conjunto D, Área Especial 01, Paranoá',
    descricao:
      'ONG que oferece alternativas culturais e educativas para crianças e jovens, promovendo letramento, cidadania e inserção social.',
    posicao: [-15.773, -47.78],
    aproximado: true,
  },

  // ===== 🎤 Ocupação Urbana e Redutos do Hip Hop =====
  {
    id: 45,
    nome: 'Praça do DI',
    categoria: 'hip-hop',
    regiao: 'Taguatinga',
    endereco: 'Setor A Norte, Taguatinga Centro',
    descricao:
      'Principal termômetro da cultura de rua em Taguatinga: palco de batalhas de rap, encontros de rock e feiras independentes.',
    posicao: [-15.8267, -48.0575],
  },
  {
    id: 46,
    nome: 'Conic',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Setor de Diversões Sul (SDS), Plano Piloto',
    descricao:
      'Maior símbolo de resistência contra-hegemônica do centro: galerias ocupadas por skatistas, produtores de rap, batalhas de rima e lojas de discos independentes.',
    posicao: [-15.7958, -47.8848],
  },
  {
    id: 47,
    nome: 'Praça Zumbi dos Palmares',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Setor de Diversões Sul (SDS), junto ao Conic',
    descricao:
      'Palco de festivais de cultura negra, teatro de rua e feiras. Local de afirmação da identidade negra e de encontro de produtores culturais independentes.',
    posicao: [-15.7958, -47.884],
  },
  {
    id: 48,
    nome: 'Praça do Bosque',
    categoria: 'esporte',
    regiao: 'Candangolândia',
    endereco: 'Praça do Bosque, Candangolândia',
    descricao:
      'Espaço comunitário apropriado pelos moradores para lazer, ensaios de dança e sociabilidade, com eventos ao ar livre.',
    posicao: [-15.8558, -47.9511],
  },

  // ===== 🎭 Teatros Independentes e Espaços Comunitários =====
  {
    id: 49,
    nome: 'Espaço Galpão do Riso',
    categoria: 'teatro',
    regiao: 'Samambaia',
    endereco: 'QS 405, Área Especial 02, Samambaia',
    descricao:
      'Celeiro do teatro independente e da cultura circense na periferia. Funciona como escola e espaço de apresentação para artistas locais. Ponto de Cultura desde 2010.',
    posicao: [-15.89, -48.1],
    aproximado: true,
  },
  {
    id: 50,
    nome: 'Casa da Cultura do Guará',
    categoria: 'centro-cultural',
    regiao: 'Guará',
    endereco: 'Guará II',
    descricao:
      'Gerida em grande parte pelo coletivo local: exposições, shows intimistas e aulas de artes, apoiando artistas plásticos, músicos e artesãos.',
    posicao: [-15.8273, -47.9737],
  },

  // ===== 🏅 Esporte e Lazer como Ocupação =====
  {
    id: 51,
    nome: 'Centro Olímpico e Paralímpico do Gama',
    categoria: 'educacao',
    regiao: 'Gama',
    endereco: 'Setor Central, Gama',
    descricao:
      'Ponto de encontro e pertencimento da comunidade, com foco em inclusão esportiva e saúde comunitária. Promove campeonatos amadores que mobilizam toda a RA.',
    posicao: [-16.0131, -48.0604],
  },
  {
    id: 52,
    nome: 'Centro Olímpico de Santa Maria',
    categoria: 'educacao',
    regiao: 'Santa Maria',
    endereco: 'Avenida Santa Maria, Santa Maria',
    descricao:
      'Garante acesso a práticas corporais orientadas em uma das RAs mais populosas do DF, formando atletas e cidadãos.',
    posicao: [-16.0164, -48.0053],
  },

  // ===== 🌳 Natureza, Memória e Meio Ambiente (Jardim Botânico / Park Way) =====
  {
    id: 53,
    nome: 'CPS - Centro de Práticas Sustentáveis (IBRAM)',
    categoria: 'natureza',
    regiao: 'Jardins Mangueiral',
    endereco: 'Avenida Mangueiral, Jardins Mangueiral',
    descricao:
      'Equipamento de educação ambiental e fortalecimento comunitário, nascido como compensação ambiental. Sedia feiras, oficinas gratuitas e hortas comunitárias.',
    posicao: [-15.8871, -47.8202],
  },
  {
    id: 54,
    nome: 'Cachoeira do Tororó',
    categoria: 'natureza',
    regiao: 'Santa Maria (região do Tororó)',
    endereco: 'Região do Tororó, acesso pela DF-140',
    descricao:
      'Ponto de ecoturismo acessível muito usado por jovens e coletivos periféricos: rapel, grupos de trilha e lazer em meio ao Cerrado.',
    posicao: [-15.9835, -47.8343],
  },
  {
    id: 55,
    nome: 'Museu do Catetinho',
    categoria: 'museu',
    regiao: 'Park Way',
    endereco: 'DF-065, Park Way Quadra 27',
    descricao:
      'O primeiro "Palácio de Tábuas" preserva a memória dos candangos que ergueram Brasília. Museu de acesso democrático cercado por mata nativa e nascentes.',
    posicao: [-15.9476, -47.9885],
  },
  {
    id: 56,
    nome: 'Reserva Ecológica do IBGE',
    categoria: 'natureza',
    regiao: 'Jardim Botânico',
    endereco: 'Rodovia BR-251, Km 46',
    descricao:
      'Barreira verde de pesquisa e resistência ambiental diante da especulação imobiliária, promovendo o território sob a ótica do bem comum e da ciência pública.',
    // Coordenadas oficiais (Wikipédia / recor.ibge.gov.br): a reserva não consta no OpenStreetMap
    posicao: [-15.9486, -47.8809],
  },

  // ===== ✊🏾 Cultura afro-brasileira =====
  {
    id: 57,
    nome: 'Praça dos Orixás (Prainha)',
    categoria: 'saberes-populares',
    regiao: 'Plano Piloto',
    endereco: 'Setor de Clubes Esportivos Sul, às margens do Lago Paranoá',
    descricao:
      'Símbolo de afirmação da cultura afro-brasileira e das religiões de matriz africana. Palco da festa de Iemanjá e de rodas de samba e capoeira à beira do lago.',
    posicao: [-15.8204, -47.8782],
  },

  // ===== 🛍️ Feiras Populares e Artesanato (Economia Circular) =====
  {
    id: 58,
    nome: 'Feira Central de Ceilândia',
    categoria: 'artesanato',
    regiao: 'Ceilândia',
    endereco: 'CNM 2, Ceilândia Centro',
    descricao:
      'Coração da economia popular do DF e reduto de repentistas, cordelistas, forró e gastronomia nordestina, mantendo viva a identidade migrante.',
    posicao: [-15.8163, -48.1045],
  },
  {
    id: 59,
    nome: 'Feira do Guará',
    categoria: 'artesanato',
    regiao: 'Guará',
    // O OpenStreetMap localiza a feira na Avenida Contorno, Guará I (a lista original citava QE 25, Guará II)
    endereco: 'Avenida Contorno, Guará I',
    descricao:
      'Uma das feiras mais tradicionais do DF: artesanato local, roupas e comida. Seus corredores são um grande ponto de sociabilidade dos moradores.',
    posicao: [-15.824, -47.9754],
  },
  {
    id: 60,
    nome: 'Vila do Artesanato de Sobradinho',
    categoria: 'artesanato',
    regiao: 'Sobradinho',
    endereco: 'Quadra 8, Área Reservada 3, Sobradinho',
    descricao:
      'Espaço de produção manual e cooperativismo dos artesãos do norte do DF, fortalecendo a geração de renda descentralizada.',
    posicao: [-15.6464, -47.7973],
    aproximado: true,
  },
  {
    id: 61,
    nome: 'Feira do Produtor de Vicente Pires',
    categoria: 'artesanato',
    regiao: 'Vicente Pires',
    endereco: 'SHVP Rua 4, Área Central, Vicente Pires (marginal da Via Estrutural)',
    descricao:
      'Focada na agricultura familiar e nos pequenos produtores do DF e Entorno, sem a intermediação das grandes redes de supermercado.',
    posicao: [-15.8132, -48.0153],
  },

  // ===== 🏛️ Museus e Espaços de Memória (A História Contada pelo Povo) =====
  {
    id: 62,
    nome: 'Museu Vivo da Memória Candanga',
    categoria: 'museu',
    regiao: 'Núcleo Bandeirante',
    endereco: 'Via EPIA Sul, Lote D, Núcleo Bandeirante',
    descricao:
      'Instalado no antigo Hospital JK, conta a história dos candangos que ergueram a capital, contrapondo-se à narrativa centrada em políticos e arquitetos.',
    posicao: [-15.8602, -47.9596],
  },
  {
    id: 63,
    nome: 'Museu Histórico e Artístico de Planaltina',
    categoria: 'museu',
    regiao: 'Planaltina',
    endereco: 'Praça Salviano Monteiro, Setor Tradicional, Planaltina',
    descricao:
      'Preserva a memória da cidade mais antiga do DF, que existia muito antes de Brasília, valorizando a cultura colonial e popular da região.',
    posicao: [-15.6212, -47.6615],
  },
  {
    id: 64,
    nome: 'Memorial dos Povos Indígenas',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'Eixo Monumental Oeste, Plano Piloto',
    descricao:
      'Projetado em espiral, como uma maloca redonda, é espaço de representatividade, arte e memória das etnias indígenas no coração da capital.',
    posicao: [-15.7848, -47.9116],
  },

  // ===== 🎭 Teatros Descentralizados e Espaços Cênicos Independentes =====
  {
    id: 65,
    nome: 'Ponto de Cultura Invenção Brasileira',
    categoria: 'teatro',
    regiao: 'Taguatinga',
    endereco: 'QSB 12/13 (Mercado Sul), Taguatinga',
    descricao:
      'Reduto do Mamulengo (teatro de bonecos popular nordestino) e das brincadeiras de tradição popular, gerido por mestres brincantes.',
    // Fica no beco do Mercado Sul: levemente deslocado para não cobrir o marcador do Mercado Sul Vive
    posicao: [-15.8412, -48.0546],
  },
  {
    id: 66,
    nome: 'Teatro Sesc Newton Rossi',
    categoria: 'teatro',
    regiao: 'Ceilândia',
    endereco: 'QNN 27, Lote B, Ceilândia Norte',
    descricao:
      'Garante que espetáculos de qualidade, inclusive de grupos locais, tenham palco na maior RA do DF, sem que a população precise ir ao Plano.',
    posicao: [-15.8202, -48.1229],
  },
  {
    id: 67,
    nome: 'Teatro Sesc Paulo Gracindo',
    categoria: 'teatro',
    regiao: 'Gama',
    endereco: 'Setor Leste Industrial, Lotes 610/620, Gama',
    descricao:
      'Papel descentralizador no sul do DF, com festivais de teatro, dança e música a preços acessíveis ou gratuitos.',
    posicao: [-16.01, -48.0586],
  },
  {
    id: 68,
    nome: 'Teatro de Arena do CAVE',
    categoria: 'teatro',
    regiao: 'Guará',
    endereco: 'Área Especial do CAVE, Guará II',
    descricao:
      'Anfiteatro ao ar livre historicamente usado para shows de rock independente, encontros de hip hop e ensaios teatrais comunitários.',
    // Posicionado junto ao complexo do CAVE (a arena não consta no OpenStreetMap)
    posicao: [-15.8268, -47.9717],
    aproximado: true,
  },
  {
    id: 69,
    nome: 'Espaço Cultural Mapati',
    categoria: 'teatro',
    regiao: 'Asa Norte',
    endereco: 'SHCGN 707, Bloco K, Asa Norte',
    descricao:
      'Um dos teatros independentes mais antigos de Brasília: artes cênicas de vanguarda, oficinas para a comunidade e cultura underground.',
    posicao: [-15.7676, -47.8915],
  },
  {
    id: 70,
    nome: 'Centro Tradicional de Invenção Cultural (Seu Estrelo)',
    categoria: 'saberes-populares',
    regiao: 'Asa Sul',
    // Fontes (Correio Braziliense, Brasil de Fato) indicam a 813 Sul, no Setor de Embaixadas
    endereco: 'SES Quadra 813, Asa Sul',
    descricao:
      'Sede do grupo "Seu Estrelo e o Fuá do Terreiro", criador do Mito do Calango Voador: manifestação popular genuinamente brasiliense, com batuques e danças próprias.',
    posicao: [-15.8323, -47.9042],
    aproximado: true,
  },

  // ===== 🏛️ O Circuito Monumental e Praça dos Três Poderes =====
  {
    id: 71,
    nome: 'Museu da Cidade (Museu Histórico de Brasília)',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'Praça dos Três Poderes',
    descricao:
      'O museu mais antigo do DF, inaugurado com a cidade em 1960 e projetado por Niemeyer. Traz textos de JK gravados nas paredes e a versão oficial da construção.',
    posicao: [-15.8007, -47.8618],
  },
  {
    id: 72,
    nome: 'Espaço Lúcio Costa',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'Praça dos Três Poderes (subterrâneo)',
    descricao:
      'Escondido sob o piso da praça, abriga a gigantesca maquete de Brasília, uma visão tátil e geográfica de como o centro do poder foi desenhado.',
    posicao: [-15.8011, -47.8617],
  },
  {
    id: 73,
    nome: 'Panteão da Pátria e da Liberdade Tancredo Neves',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'Praça dos Três Poderes',
    descricao:
      'Monumento em forma de pomba com o Livro de Aço dos Heróis Nacionais (incluindo Zumbi dos Palmares e Tiradentes) e vitrais de Marianne Peretti.',
    posicao: [-15.8016, -47.8602],
  },
  {
    id: 74,
    nome: 'Memorial JK',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'Eixo Monumental Oeste',
    descricao:
      'Mausoléu e museu dedicado a Juscelino Kubitschek, ápice da arquitetura memorialística do Plano Piloto.',
    posicao: [-15.7842, -47.9134],
  },

  // ===== 🖼️ Museus de Arte, Design e Centros Culturais =====
  {
    id: 75,
    nome: 'Centro Cultural Banco do Brasil (CCBB Brasília)',
    categoria: 'centro-cultural',
    regiao: 'Plano Piloto',
    endereco: 'SCES Trecho 2',
    descricao:
      'Um dos centros culturais mais visitados do país: exposições internacionais, cinema, teatro e uma área verde muito ocupada pela população nos fins de semana.',
    posicao: [-15.8137, -47.8383],
  },
  {
    id: 76,
    nome: 'Museu de Arte de Brasília (MAB)',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'SHTN Trecho 1, às margens do Lago Paranoá',
    descricao:
      'Acervo rico em arte moderna, contemporânea e design de mobiliário, devolvido à população após anos fechado.',
    posicao: [-15.7878, -47.8334],
  },
  {
    id: 77,
    nome: 'Fundação Athos Bulcão',
    categoria: 'centro-cultural',
    regiao: 'Asa Sul',
    // Endereço da sede segundo o site oficial (fundathos.org.br, notícia de 07/01/2022)
    endereco: 'CRS 510, Bloco B, Loja 51 (acesso pela W3 Sul), Asa Sul',
    descricao:
      'Dedicada à memória do artista que mais democratizou a arte no DF, levando sua azulejaria para ruas, escolas públicas e hospitais.',
    posicao: [-15.817, -47.9117],
    aproximado: true,
  },
  {
    id: 78,
    nome: 'Caixa Cultural Brasília',
    categoria: 'centro-cultural',
    regiao: 'Plano Piloto',
    endereco: 'SBS Quadra 4, Lotes 3/4',
    descricao:
      'Galerias de arte, teatro e jardim interno de Burle Marx: exposições gratuitas e shows a preços populares no coração comercial da cidade.',
    posicao: [-15.804, -47.8843],
  },
  {
    id: 79,
    nome: 'Museu Nacional dos Correios',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'SCS Quadra 4',
    descricao:
      'Em área de intensa circulação de trabalhadores, abriga exposições de arte e filatelia, quebrando a rotina corporativa do setor.',
    posicao: [-15.7967, -47.8885],
  },

  // ===== 🔬 Museus Universitários, Temáticos e Científicos =====
  {
    id: 80,
    nome: 'Museu de Geociências da UnB',
    categoria: 'museu',
    regiao: 'Asa Norte',
    endereco: 'Instituto Central de Ciências (ICC), Campus Darcy Ribeiro, Asa Norte',
    descricao:
      'Milhares de amostras de minerais, rochas, fósseis e meteoritos, muito procurado para a educação científica básica.',
    // Marcado no ICC (o museu não consta no OpenStreetMap)
    posicao: [-15.7628, -47.8692],
    aproximado: true,
  },
  {
    id: 81,
    nome: 'Museu de Anatomia da UnB',
    categoria: 'museu',
    regiao: 'Asa Norte',
    endereco: 'Faculdade de Medicina, Campus Darcy Ribeiro, Asa Norte',
    descricao: 'Divulgação científica sobre o corpo humano para estudantes e escolas da rede pública.',
    // Marcado na Faculdade de Medicina (o museu não consta no OpenStreetMap)
    posicao: [-15.7687, -47.8662],
    aproximado: true,
  },
  {
    id: 82,
    nome: 'Museu da Imprensa Nacional',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'SIG Quadra 6',
    descricao:
      'Tesouro pouco conhecido com equipamentos históricos, incluindo a prensa usada por Machado de Assis na Imprensa Nacional do Rio de Janeiro.',
    posicao: [-15.7926, -47.9141],
  },
  {
    id: 83,
    nome: 'Museu de Valores do Banco Central',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    endereco: 'SBS Quadra 3, Bloco B',
    descricao:
      'Acervo numismático do Brasil (cédulas e moedas antigas), barras de ouro e a história da economia do país contada de forma interativa.',
    posicao: [-15.8031, -47.885],
  },

  // ===== 🎤 Batalhas de Rima (Descentralização e Ocupação) =====
  {
    id: 84,
    nome: 'Batalha do Bicalho',
    categoria: 'hip-hop',
    regiao: 'Taguatinga',
    endereco: 'Praça do Bicalho, QND, Taguatinga Norte',
    descricao:
      'Uma das batalhas mais tradicionais e formadoras de público de Taguatinga, numa praça cercada por comércio popular.',
    posicao: [-15.8092, -48.0634],
  },
  {
    id: 85,
    nome: 'Batalha da Sequela',
    categoria: 'hip-hop',
    regiao: 'Guará',
    endereco: 'Praça da QE 38, Guará II',
    descricao: 'Ponto histórico de resistência do rap no Guará, reunindo MCs locais em um espaço de forte convivência de bairro.',
    // O OpenStreetMap localiza a QE 38, mas não a praça
    posicao: [-15.8491, -47.9713],
    aproximado: true,
  },
  {
    id: 86,
    nome: 'Batalha da Santinha',
    categoria: 'hip-hop',
    regiao: 'Sobradinho',
    endereco: 'Praça da Santinha (Paróquia Nossa Senhora do Rosário), Quadra 2, Sobradinho',
    descricao: 'O grande polo do freestyle e da poesia urbana na região norte do DF.',
    // Marcada na Paróquia N. Sra. do Rosário de Fátima (OpenStreetMap), que fica na Vila Dnocs
    posicao: [-15.6471, -47.8021],
    aproximado: true,
  },
  {
    id: 87,
    nome: 'Batalha do Buraco do Tatu',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Passagem subterrânea da Rodoviária do Plano Piloto',
    descricao:
      'Ponto de intersecção máxima do DF. Rimar no meio do fluxo de trabalhadores é um dos maiores símbolos do projeto Vozes do Território.',
    // Sob a Rodoviária: levemente deslocado para não cobrir o marcador dela
    posicao: [-15.7943, -47.8838],
  },
  {
    id: 88,
    nome: 'Batalha do Varjão',
    categoria: 'hip-hop',
    regiao: 'Varjão',
    endereco: 'Praça Central do Varjão',
    descricao:
      'Espaço fundamental de letramento e afirmação da juventude em uma RA que luta por mais equipamentos culturais.',
    // O OpenStreetMap só encontrou a "Praça do Bosque" do Varjão
    posicao: [-15.7104, -47.8747],
    aproximado: true,
  },
  {
    id: 89,
    nome: 'Batalha de São Sebastião',
    categoria: 'hip-hop',
    regiao: 'São Sebastião',
    endereco: 'Praça da Vila Nova, São Sebastião',
    descricao: 'Forte ponto de convergência dos artistas e beatmakers do leste do DF.',
    // Marcada no centro do bairro Vila Nova (a praça não consta no OpenStreetMap)
    posicao: [-15.9073, -47.7577],
    aproximado: true,
  },

  // ===== 🕺 Breaking, Danças Urbanas e Berços do Hip Hop =====
  {
    id: 90,
    nome: 'Galeria dos Estados',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Passagem subterrânea entre o SCS e o SBS',
    descricao:
      'Berço absoluto da cultura hip hop e do breaking no DF. Até hoje é palco de rodas de dança, encontros de DJs e grafite.',
    posicao: [-15.7991, -47.8847],
  },
  {
    id: 91,
    nome: 'Centro de Dança do Distrito Federal (CDDF)',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'SAN, Via N2 (próximo ao Teatro Nacional)',
    descricao:
      'Equipamento estatal fortemente ocupado por coletivos periféricos de danças urbanas (hip hop, vogue, waacking), que usam as salas gratuitas para ensaios e formação.',
    posicao: [-15.7923, -47.8758],
  },
  {
    id: 92,
    nome: 'Rodoviária do Plano Piloto (treinos de breaking)',
    categoria: 'hip-hop',
    regiao: 'Plano Piloto',
    endereco: 'Eixo Monumental (piso superior e plataformas)',
    descricao:
      'Grupos de dança de rua usam os amplos espaços de concreto para treinos abertos de breaking e coreografias, dialogando com quem está em trânsito.',
    posicao: [-15.7938, -47.8834],
  },

  // ===== 🛹 Samambaia (Ocupação Urbana e Freestyle) =====
  {
    id: 93,
    nome: 'Pista de Skate de Samambaia (Centro Urbano)',
    categoria: 'esporte',
    regiao: 'Samambaia',
    endereco: 'Quadra 302, Samambaia Sul (ao lado do Complexo Cultural)',
    descricao:
      'Grande ponto de convergência de skatistas, grafiteiros e da cultura de rua da RA, funcionando como galeria a céu aberto do grafite local.',
    // Marcada ao lado do Complexo Cultural (a pista não consta no OpenStreetMap)
    posicao: [-15.8815, -48.09],
    aproximado: true,
  },
  {
    id: 94,
    nome: 'Batalha da 302',
    categoria: 'hip-hop',
    regiao: 'Samambaia',
    endereco: 'Praça/pista da Quadra 302, Samambaia Sul',
    descricao: 'Consolida o Centro Urbano de Samambaia como reduto autônomo do freestyle e da poesia urbana.',
    // Mesmo espaço da pista: levemente deslocada para os marcadores não se sobreporem
    posicao: [-15.8819, -48.0895],
    aproximado: true,
  },
  {
    id: 95,
    nome: 'Batalha da Estação Furnas',
    categoria: 'hip-hop',
    regiao: 'Samambaia',
    endereco: 'Estação Furnas do metrô, Samambaia',
    descricao:
      'Ocupação cultural que aproveita o grande fluxo de trabalhadores e jovens na estação para rodas de rima e beatbox.',
    posicao: [-15.865, -48.0598],
  },

  // ===== 🎭 Taguatinga: teatro, skate e cultura popular =====
  {
    id: 96,
    nome: 'Teatro da Praça',
    categoria: 'teatro',
    regiao: 'Taguatinga',
    endereco: 'Avenida Comercial, Setor Central de Taguatinga (próximo à Praça do Relógio)',
    descricao:
      'Equipamento histórico de resistência das artes cênicas na região, garantindo palco para grupos de teatro e dança descentralizados.',
    posicao: [-15.8319, -48.0577],
  },
  {
    id: 97,
    nome: 'Pista de Skate da QNJ/QNL',
    categoria: 'esporte',
    regiao: 'Taguatinga',
    endereco: 'Área verde entre a QNJ e a QNL, Taguatinga Norte',
    descricao:
      'Berço do skate de rua mais cru e tradicional, com ocupação intensa da juventude local e muros marcados pelo grafite (pixo e arte urbana).',
    // Marcada entre os setores QNJ e QNL (a pista não consta no OpenStreetMap)
    posicao: [-15.818, -48.084],
    aproximado: true,
  },
  {
    id: 98,
    nome: 'Batalha da QNJ',
    categoria: 'hip-hop',
    regiao: 'Taguatinga',
    endereco: 'Pista de skate da QNJ, Taguatinga Norte',
    descricao: 'Une as duas frentes do hip hop, rima e esporte, no mesmo espaço urbano junto à cultura do skate.',
    // Mesmo espaço da pista: levemente deslocada para os marcadores não se sobreporem
    posicao: [-15.8176, -48.0835],
    aproximado: true,
  },
  {
    id: 99,
    nome: 'Praça do Coreto (QNA)',
    categoria: 'saberes-populares',
    regiao: 'Taguatinga',
    endereco: 'Setor A Norte (QNA), Taguatinga',
    descricao:
      'Praça de forte valor comunitário onde blocos carnavalescos descentralizados, como o tradicional Mamãe Taguá, fazem seus ensaios ao ar livre.',
    // Marcada no centro da QNA (a praça não consta no OpenStreetMap)
    posicao: [-15.8247, -48.0578],
    aproximado: true,
  },
  {
    id: 100,
    nome: 'Teatro Yara Amaral (SESI Taguatinga)',
    categoria: 'teatro',
    regiao: 'Taguatinga',
    // O OpenStreetMap registra o Centro Cultural Sesi na QNF 24 (a lista original citava QF 1)
    endereco: 'Centro Cultural Sesi, QNF 24, Taguatinga Norte',
    descricao:
      'Recebe shows, orquestras populares e teatro a preços acessíveis, mantendo a formação de plateia longe do Plano Piloto.',
    posicao: [-15.8126, -48.0728],
  },

  // ===== 🏙️ Águas Claras (A Ocupação do Espaço Gentrificado) =====
  {
    id: 101,
    nome: 'Batalha da Estação (Águas Claras)',
    categoria: 'hip-hop',
    regiao: 'Águas Claras',
    endereco: 'Praça da Estação Águas Claras do Metrô',
    descricao:
      'A juventude aproveita o amplo calçadão e o alto fluxo de trabalhadores para batalhas de rima e rodas de breaking no centro comercial da RA.',
    posicao: [-15.84, -48.0283],
  },

  // ===== 🏘️ Vicente Pires (Resistência na Adaptação do Espaço Urbano) =====
  // Pela origem no parcelamento irregular do solo, a RA tem carência crônica de praças formais
  {
    id: 102,
    nome: 'Complexo Comunitário da Rua 4',
    categoria: 'esporte',
    regiao: 'Vicente Pires',
    endereco: 'Área ao longo da Rua 4, Vicente Pires',
    descricao:
      'Na ausência de parques estruturados, espaços residuais e quadras poliesportivas ao longo da via funcionam como polos de encontro esportivo e convivência da juventude.',
    // Marcado na Rua 4 (o OpenStreetMap só tem o traçado da rua)
    posicao: [-15.8158, -48.0237],
    aproximado: true,
  },
  {
    id: 103,
    nome: 'Batalha da VP (Vicente Pires)',
    categoria: 'hip-hop',
    regiao: 'Vicente Pires',
    endereco: 'Itinerante: calçadas próximas à Feira do Produtor e trechos da Rua 8',
    descricao:
      'Movimento quase itinerante que improvisa estruturas de som nas ruas para manter o freestyle ativo no território, prova da resiliência da juventude local.',
    // Batalha itinerante: marcada junto à Feira do Produtor
    posicao: [-15.8137, -48.0159],
    aproximado: true,
  },

  // ===== ✊🏾 Arniqueira e Areal (O Reduto Periférico) =====
  {
    id: 104,
    nome: 'Praça da QS 11 (Areal)',
    categoria: 'esporte',
    regiao: 'Arniqueira',
    endereco: 'QS 11, Areal',
    descricao:
      'Centro nervoso da juventude da região: torneios de basquete de rua (streetball), encontros de grafiteiros e socialização de bairro.',
    // Marcada na via QS 11 (a praça não consta no OpenStreetMap)
    posicao: [-15.8679, -48.021],
    aproximado: true,
  },
  {
    id: 105,
    nome: 'Batalha do Areal (BDA)',
    categoria: 'hip-hop',
    regiao: 'Arniqueira',
    endereco: 'Praças da QS 07 / QS 11, Areal',
    descricao:
      'Um dos movimentos hip hop mais firmes da região: espaço de letramento e afirmação de identidade da juventude trabalhadora, em contraste com os condomínios ao redor.',
    // Acontece entre as praças da QS 07 e da QS 11
    posicao: [-15.865, -48.0222],
    aproximado: true,
  },
  {
    id: 106,
    nome: 'Parque Ecológico do Areal',
    categoria: 'natureza',
    regiao: 'Arniqueira',
    endereco: 'Limite entre Areal e Arniqueira',
    descricao:
      'Área verde que a comunidade milita para estruturar e preservar como parque de uso público irrestrito, garantindo o direito à natureza contra o cercamento privado.',
    posicao: [-15.8602, -48.0213],
  },

  // ===== Equipamentos do Plano Piloto =====
  {
    id: 1,
    nome: 'Teatro Nacional Cláudio Santoro',
    categoria: 'teatro',
    regiao: 'Plano Piloto',
    descricao: 'Principal teatro de Brasília, projetado por Oscar Niemeyer.',
    posicao: [-15.7919, -47.8803],
  },
  {
    id: 2,
    nome: 'Museu Nacional da República',
    categoria: 'museu',
    regiao: 'Plano Piloto',
    descricao: 'Museu de arte contemporânea no Eixo Monumental.',
    posicao: [-15.7974, -47.8782],
  },
  {
    id: 3,
    nome: 'Espaço Cultural Renato Russo',
    categoria: 'centro-cultural',
    regiao: 'Asa Sul',
    descricao: 'Espaço com teatro, galeria e oficinas na 508 Sul.',
    posicao: [-15.8127, -47.9059],
  },
  {
    id: 5,
    nome: 'Feira de Artesanato da Torre de TV',
    categoria: 'artesanato',
    regiao: 'Plano Piloto',
    endereco: 'Eixo Monumental, Plano Piloto',
    descricao:
      'Embora esteja no centro hegemônico, é ocupada há décadas por trabalhadores e artesãos, trazendo a estética e a produção das RAs para o centro do poder.',
    posicao: [-15.7903, -47.8947],
  },
]
