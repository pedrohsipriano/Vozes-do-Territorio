import { useState } from 'react'
import { CATEGORIAS } from '../data/locais'
import './Painel.css'

// Lista de locais com filtro por categoria
export default function ListaLocais({ locais, onSelecionar, onRemover }) {
  const [filtro, setFiltro] = useState('todas')

  // Aplica o filtro de categoria selecionado
  const visiveis = filtro === 'todas' ? locais : locais.filter((l) => l.categoria === filtro)

  return (
    <section>
      <h2 className="painel__titulo">Locais ({visiveis.length})</h2>

      <select className="lista__filtro" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="todas">Todas as categorias</option>
        {CATEGORIAS.map((c) => (
          <option key={c.id} value={c.id}>{c.nome}</option>
        ))}
      </select>

      <ul className="lista">
        {visiveis.map((local) => (
          <li key={local.id} className="lista__item">
            {/* Bolinha com a cor da categoria (reaproveita as classes do marcador) */}
            <span className={`lista__cor marcador--${local.categoria}`} />

            {/* Clicar no nome centraliza o mapa no local */}
            <button className="lista__nome" onClick={() => onSelecionar(local.posicao)}>
              {local.nome}
              {local.regiao && <small>{local.regiao}</small>}
            </button>

            <button className="lista__remover" title="Remover" onClick={() => onRemover(local.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
