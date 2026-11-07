import { modoOnline } from '../services/locaisService'
import './Painel.css'

// Lista de locais (já filtrados pela categoria escolhida no App)
export default function ListaLocais({ locais, erro, onSelecionar, onRemover }) {
  return (
    <section>
      <h2 className="painel__titulo">Locais ({locais.length})</h2>

      {/* Aviso enquanto o banco compartilhado não estiver configurado */}
      {!modoOnline && (
        <p className="aviso">
          Modo de teste: os locais cadastrados ficam salvos só neste navegador. Configure o Supabase (veja o README)
          para compartilhar com todos.
        </p>
      )}

      {erro && <p className="aviso aviso--erro">{erro}</p>}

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

            {/* Oculta só neste navegador: ninguém apaga locais pelo site */}
            <button className="lista__remover" title="Ocultar neste navegador" onClick={() => onRemover(local.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
