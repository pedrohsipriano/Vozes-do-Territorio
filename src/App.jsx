import { useState } from 'react'
import Mapa from './components/Mapa'
import FormLocal from './components/FormLocal'
import ListaLocais from './components/ListaLocais'
import FiltroCategoria from './components/FiltroCategoria'
import ListaEventos from './components/ListaEventos'
import FormEvento from './components/FormEvento'
import { useLocais } from './hooks/useLocais'
import { useEventos } from './hooks/useEventos'
import { filtrarPorPeriodo } from './utils/datas'
import './App.css'

// Abas do painel lateral
const ABAS = [
  { id: 'eventos', nome: '🎉 O que fazer?' },
  { id: 'locais', nome: '📍 Locais' },
]

// Página principal: cabeçalho + painel lateral (abas) + mapa
export default function App() {
  const { locais, erro: erroLocais, adicionarLocal, removerLocal } = useLocais()
  const { eventos, carregando, erro, adicionarEvento } = useEventos()

  // Aba ativa do painel e se o formulário de evento está aberto
  const [aba, setAba] = useState('eventos')
  const [criandoEvento, setCriandoEvento] = useState(false)
  // Como o local do evento é informado: "endereco" (busca/clique no mapa) ou "lista"
  const [modoLocalEvento, setModoLocalEvento] = useState('endereco')

  // Filtros: categoria (vale para mapa, locais e eventos) e período da agenda
  const [categoria, setCategoria] = useState('todas')
  const [periodo, setPeriodo] = useState('hoje')

  // Ponto clicado no mapa (ainda não salvo)
  const [novaPosicao, setNovaPosicao] = useState(null)
  // Posição para onde o mapa deve "voar" ao clicar na lista
  const [focoPosicao, setFocoPosicao] = useState(null)

  // Aplica o filtro de categoria em locais e eventos, e o de período nos eventos
  const daCategoria = (item) => categoria === 'todas' || item.categoria === categoria
  const locaisVisiveis = locais.filter(daCategoria)
  const eventosVisiveis = filtrarPorPeriodo(eventos, periodo).filter(daCategoria)

  // Cria uma cópia da posição para o mapa voar mesmo clicando duas vezes no mesmo item
  const focar = (posicao) => setFocoPosicao([...posicao])

  // Salva o local (banco ou navegador) e limpa o ponto temporário.
  // Se falhar, o erro sobe para o formulário, que continua aberto
  const salvarLocal = async (local) => {
    await adicionarLocal(local)
    setNovaPosicao(null)
  }

  // Abre/fecha o formulário de evento limpando o ponto temporário
  const abrirFormEvento = (aberto) => {
    setCriandoEvento(aberto)
    setNovaPosicao(null)
  }

  // Salva o evento, fecha o formulário e mostra no mapa
  const salvarEvento = async (evento) => {
    await adicionarEvento(evento)
    abrirFormEvento(false)
    focar(evento.posicao)
  }

  // Ponto do evento definido pela busca de endereço: marca e leva o mapa até ele
  const marcarPontoEvento = (posicao) => {
    setNovaPosicao(posicao)
    if (posicao) focar(posicao)
  }

  // Troca de aba limpando o ponto temporário
  const trocarAba = (id) => {
    setAba(id)
    setNovaPosicao(null)
  }

  // Clicar no mapa marca um ponto: na aba "Locais" (novo local)
  // ou ao divulgar evento por endereço (ajuste do ponto exato)
  const cliqueMapaAtivo =
    aba === 'locais' || (aba === 'eventos' && criandoEvento && modoLocalEvento === 'endereco')

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Vozes do Território</h1>
        <p>Cultura viva, gratuita e perto de você no Distrito Federal</p>
      </header>

      <main className="conteudo">
        <aside className="painel">
          <nav className="abas">
            {ABAS.map((a) => (
              <button
                key={a.id}
                className={`abas__botao ${aba === a.id ? 'abas__botao--ativo' : ''}`}
                onClick={() => trocarAba(a.id)}
              >
                {a.nome}
              </button>
            ))}
          </nav>

          <FiltroCategoria valor={categoria} onChange={setCategoria} />

          {aba === 'eventos' &&
            (criandoEvento ? (
              <FormEvento
                locais={locais}
                modo={modoLocalEvento}
                onModo={setModoLocalEvento}
                posicaoMapa={novaPosicao}
                onPosicao={marcarPontoEvento}
                onSalvar={salvarEvento}
                onCancelar={() => abrirFormEvento(false)}
              />
            ) : (
              <ListaEventos
                eventos={eventosVisiveis}
                periodo={periodo}
                onPeriodo={setPeriodo}
                carregando={carregando}
                erro={erro}
                onSelecionar={focar}
                onNovo={() => abrirFormEvento(true)}
              />
            ))}

          {aba === 'locais' && (
            <>
              <FormLocal posicao={novaPosicao} onSalvar={salvarLocal} onCancelar={() => setNovaPosicao(null)} />
              <ListaLocais
                locais={locaisVisiveis}
                erro={erroLocais}
                onSelecionar={focar}
                onRemover={removerLocal}
              />
            </>
          )}
        </aside>

        <div className="conteudo__mapa">
          <Mapa
            locais={locaisVisiveis}
            eventos={eventosVisiveis}
            novaPosicao={novaPosicao}
            onCliqueMapa={cliqueMapaAtivo ? setNovaPosicao : null}
            focoPosicao={focoPosicao}
          />
        </div>
      </main>
    </div>
  )
}
