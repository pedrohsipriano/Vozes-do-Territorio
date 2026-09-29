# Vozes do Território

Projeto de extensão universitária que busca **mapear e dar visibilidade aos espaços culturais do Distrito Federal** — do Plano Piloto às demais regiões administrativas.

## Sobre o projeto

A cultura do DF vai muito além dos grandes equipamentos do centro de Brasília. Teatros, casas de cultura, pontos de música, feiras de artesanato e coletivos estão espalhados por todo o território, mas muitas vezes são pouco conhecidos fora de suas comunidades.

O **Vozes do Território** reúne esses locais em um **mapa interativo**, permitindo que qualquer pessoa:

- visualize os espaços culturais do DF, identificados por categoria;
- cadastre novos locais clicando diretamente no mapa;
- filtre e encontre locais rapidamente pela lista lateral.

O objetivo é construir, de forma colaborativa, um retrato da diversidade cultural do DF e aproximar a população desses espaços.

> **Status:** versão inicial. Os locais cadastrados ficam salvos apenas no navegador de quem os cadastrou (`localStorage`); ainda não há backend/banco de dados compartilhado.

## Funcionalidades

- Mapa do DF com locais culturais marcados por cor de categoria (Teatro, Museu, Centro Cultural, Música, Artesanato/Feira, Outro).
- Cadastro de novo local ao clicar no mapa (nome, categoria, região administrativa e descrição).
- Lista lateral com filtro por categoria; ao clicar em um local, o mapa se move até ele.
- Remoção de locais.
- Layout responsivo (computador e celular).

## Tecnologias

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org) — mapa interativo
- [OpenStreetMap](https://www.openstreetmap.org) — camada de mapa gratuita (não precisa de chave de API)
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

### 4. Iniciar o projeto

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
