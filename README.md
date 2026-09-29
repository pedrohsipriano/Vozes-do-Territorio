# Vozes do Território

Projeto de extensão universitária que busca **mapear e dar visibilidade aos espaços culturais do Distrito Federal** — do Plano Piloto às demais regiões administrativas — e responder à pergunta: **"o que fazer hoje, de graça, perto de mim?"**

## Sobre o projeto

A cultura do DF vai muito além dos grandes equipamentos do centro de Brasília. Batalhas de rima, casas de cultura, pontos de capoeira, pistas de skate, CEUs das Artes e coletivos estão espalhados por todo o território, mas muitas vezes são pouco conhecidos fora de suas comunidades.

O **Vozes do Território** reúne esses locais em um **mapa interativo** e mantém uma **agenda colaborativa de eventos gratuitos**, permitindo que qualquer pessoa:

- visualize os espaços culturais do DF, identificados por categoria;
- descubra eventos gratuitos acontecendo hoje, nos próximos dias ou **ao vivo agora**;
- divulgue eventos do seu coletivo, batalha ou espaço para toda a comunidade;
- cadastre novos locais clicando diretamente no mapa.

O objetivo é construir, de forma colaborativa, um retrato vivo da diversidade cultural do DF e aproximar a população desses espaços.

## Funcionalidades

### 🎉 O que fazer? (agenda de eventos)

- Lista de eventos gratuitos filtrada por período: **Hoje**, **7 dias** ou **Todos** os próximos.
- Selo **● Ao vivo** para eventos acontecendo agora (atualiza sozinho a cada minuto).
- Eventos aparecem no mapa com o ícone 🎉 ao lado do local; ao clicar, mostra data, horário, organização e descrição.
- Qualquer pessoa pode **divulgar um evento** (é obrigatório confirmar que é gratuito e aberto ao público). O local pode ser informado de duas formas:
  - **Digitar endereço**: busca o endereço no DF pelo [Nominatim/OpenStreetMap](https://nominatim.org) (gratuito, sem chave) e marca no mapa; se a busca não achar ou errar, basta clicar no ponto exato do mapa.
  - **Escolher da lista**: usa um dos locais já cadastrados no mapa.
- Com o Supabase configurado, os eventos são compartilhados entre todos e aparecem **em tempo real** para quem está com o site aberto. Sem ele, o site funciona em **modo de teste** (eventos salvos só no navegador).

### 📍 Locais

- Mapa do DF com locais culturais marcados por cor de categoria (Hip Hop/Batalhas de Rima, Espaços Comunitários/Saberes Populares, CEUs das Artes/Praças dos Direitos, Esporte/Espaço Público, Educação e Extensão Cidadã (Escolas Parque e Centros Olímpicos e Paralímpicos), Natureza e Meio Ambiente, Centro Cultural, Teatro, Museu, Música, Artesanato/Feira, Outro).
- 106 locais pré-cadastrados em diversas regiões (Ceilândia, Sol Nascente/Pôr do Sol, Taguatinga, Águas Claras, Arniqueira, Vicente Pires, Samambaia, Riacho Fundo I, Brazlândia, Recanto das Emas, Planaltina, Sobradinho, Paranoá, Itapoã, Varjão, São Sebastião, Jardins Mangueiral, Jardim Botânico, Park Way, SCIA/Estrutural, Guará, Candangolândia, Núcleo Bandeirante, Gama, Santa Maria, Plano Piloto), com endereço e descrição.
- Coordenadas conferidas no OpenStreetMap; os locais que não puderam ser confirmados exibem o aviso "⚠️ Localização aproximada" e podem ser ajustados em `src/data/locais.js`.
- Cadastro de novo local ao clicar no mapa, na aba "Locais" (nome, categoria, região administrativa, endereço e descrição). Os locais cadastrados ficam salvos no navegador (`localStorage`).
- Remoção de locais.

### Geral

- **Filtro por categoria** que vale para o mapa, a lista de locais e a agenda de eventos ao mesmo tempo.
- Clicar em um local ou evento da lista leva o mapa até ele.
- Layout responsivo (computador e celular).

## Tecnologias

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org) — mapa interativo
- [OpenStreetMap](https://www.openstreetmap.org) — camada de mapa gratuita (não precisa de chave de API)
- [Nominatim](https://nominatim.org) — busca de endereços do OpenStreetMap (gratuita, sem chave; limite de 1 busca por segundo)
- [Supabase](https://supabase.com) — banco de dados PostgreSQL gratuito na nuvem + tempo real (agenda de eventos)
- ESLint — padronização do código

## Como rodar na sua máquina

### 1. Pré-requisitos

- [Node.js](https://nodejs.org) **versão 20.19 ou superior** (recomendado: versão LTS mais recente). O `npm` já vem junto.
- [Git](https://git-scm.com)

Para conferir se estão instalados, rode no terminal:

```bash
node --version
npm --version
git --version
```

### 2. Clonar o repositório

```bash
git clone https://github.com/pedrohsipriano/Vozes-do-Territorio.git
cd Vozes-do-Territorio
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. (Opcional) Configurar o Supabase para compartilhar eventos

Sem este passo o site funciona normalmente, mas em **modo de teste**: os eventos ficam salvos só no seu navegador.

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e clique em **New project**.
2. No projeto, abra **SQL Editor → New query**, cole o conteúdo de [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**. Isso cria a tabela de eventos, as regras de segurança e o tempo real. (Se o `schema.sql` for atualizado no futuro, é só rodar de novo: ele não apaga dados.)
3. Em **Project Settings → API**, copie a **Project URL** e a chave **anon public**.
4. Na pasta do projeto, copie o arquivo `.env.example` para `.env.local` e cole os valores:

   ```bash
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
   ```

5. Reinicie o `npm run dev`. O aviso de "Modo de teste" some da agenda.

> O `.env.local` **não** vai para o GitHub (está no `.gitignore`). A chave `anon` é pública por natureza; a proteção dos dados é feita pelas regras de segurança (RLS) do `schema.sql`: qualquer pessoa pode **ler** e **cadastrar** eventos gratuitos com data de hoje em diante, mas ninguém consegue **editar ou apagar** pelo site. A moderação (apagar eventos indevidos) é feita pelo painel do Supabase, em **Table Editor → eventos**.

### 5. Iniciar o projeto

```bash
npm run dev
```

O terminal vai mostrar um endereço, normalmente `http://localhost:5173`. Abra-o no navegador.

Para parar o servidor, pressione `Ctrl + C` no terminal.

### Outros comandos

| Comando           | O que faz                                        |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento             |
| `npm run build`   | Gera a versão de produção na pasta `dist/`       |
| `npm run preview` | Abre localmente a versão gerada pelo `build`     |
| `npm run lint`    | Verifica o código em busca de erros de padrão    |

## Estrutura

```text
supabase/schema.sql                # Tabela de eventos, regras de segurança e tempo real
.env.example                       # Modelo das variáveis de ambiente do Supabase
src/
├── components/
│   ├── Mapa.jsx / Mapa.css        # Mapa Leaflet, marcadores de locais e eventos
│   ├── FiltroCategoria.jsx        # Filtro de categoria (mapa + listas)
│   ├── ListaEventos.jsx           # Agenda "O que fazer?" com filtro de período
│   ├── FormEvento.jsx             # Formulário para divulgar evento gratuito
│   ├── FormLocal.jsx              # Formulário de novo local
│   ├── ListaLocais.jsx            # Lista de locais
│   └── Painel.css                 # Estilos do painel lateral
├── data/locais.js                 # Categorias, centro do mapa e locais iniciais
├── hooks/
│   ├── useLocais.js               # Estado dos locais + persistência no localStorage
│   └── useEventos.js              # Agenda: carga, tempo real e cadastro de eventos
├── services/
│   ├── supabase.js                # Conexão com o Supabase (se configurado)
│   ├── geocodificacao.js          # Busca de endereços no DF (Nominatim/OpenStreetMap)
│   └── eventosService.js          # Leitura/gravação de eventos (Supabase ou localStorage)
├── utils/datas.js                 # Datas, "ao vivo" e filtros de período
├── App.jsx / App.css              # Layout da página, abas e filtros
└── index.css                      # Paleta de cores e estilos globais
```
