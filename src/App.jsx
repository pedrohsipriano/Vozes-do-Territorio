import { useState } from 'react'
import Mapa from './components/Mapa'
import FormLocal from './components/FormLocal'
import ListaLocais from './components/ListaLocais'
import { useLocais } from './hooks/useLocais'
import './App.css'

// Página principal: cabeçalho + painel lateral + mapa
export default function App() {
  const { locais, adicionarLocal, removerLocal } = useLocais()

  // Ponto clicado no mapa (ainda não salvo)
  const [novaPosicao, setNovaPosicao] = useState(null)
  // Posição para onde o mapa deve "voar" ao clicar na lista
  const [focoPosicao, setFocoPosicao] = useState(null)

  // Salva o local e limpa o ponto temporário
  const salvar = (local) => {
    adicionarLocal(local)
    setNovaPosicao(null)
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Vozes do Território</h1>
        <p>Mapeamento colaborativo dos espaços culturais do Distrito Federal</p>
      </header>

      <main className="conteudo">
        <aside className="painel">
          <FormLocal posicao={novaPosicao} onSalvar={salvar} onCancelar={() => setNovaPosicao(null)} />
          <ListaLocais locais={locais} onSelecionar={setFocoPosicao} onRemover={removerLocal} />
        </aside>

        <div className="conteudo__mapa">
          <Mapa
            locais={locais}
            novaPosicao={novaPosicao}
            onCliqueMapa={setNovaPosicao}
            focoPosicao={focoPosicao}
          />
        </div>
      </main>
    </div>
  )
}
