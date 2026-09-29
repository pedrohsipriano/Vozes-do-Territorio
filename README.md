# Vozes do Território

Projeto de extensão para mapear locais culturais do Distrito Federal em um mapa interativo.

## Tecnologias

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org) — mapa interativo
- [OpenStreetMap](https://www.openstreetmap.org) — camada de mapa gratuita (não precisa de chave de API)
- ESLint

## Como executar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run lint     # verificação de código
```

## Funcionalidades

- Mapa do DF com locais culturais marcados por cor de categoria.
- Clique no mapa para escolher um ponto e cadastrar um novo local (nome, categoria, região, descrição).
- Lista lateral com filtro por categoria; clicar em um local centraliza o mapa nele.
- Remoção de locais.
- Os dados ficam salvos no navegador (`localStorage`) — ainda não há backend.

## Estrutura

```text
src/
├── components/
│   ├── Mapa.jsx / Mapa.css        # Mapa Leaflet, marcadores e eventos de clique
│   ├── FormLocal.jsx              # Formulário de novo local
│   ├── ListaLocais.jsx            # Lista com filtro por categoria
│   └── Painel.css                 # Estilos do painel lateral
├── data/locais.js                 # Categorias, centro do mapa e locais iniciais
├── hooks/useLocais.js             # Estado dos locais + persistência no localStorage
├── App.jsx / App.css              # Layout da página
└── index.css                      # Paleta de cores e estilos globais
```
