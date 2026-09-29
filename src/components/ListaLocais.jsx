import './Painel.css'

// Lista de locais (já filtrados pela categoria escolhida no App)
export default function ListaLocais({ locais, onSelecionar, onRemover }) {
  return (
    <section>
      <h2 className="painel__titulo">Locais ({locais.length})</h2>

      <ul className="lista">
        {locais.map((local) => (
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
