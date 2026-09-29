import { modoOnline } from '../services/eventosService'
import { estaAoVivo, formatarData, formatarHorario } from '../utils/datas'
import './Painel.css'

// Opções de período da agenda
const PERIODOS = [
  { id: 'hoje', nome: 'Hoje' },
  { id: 'semana', nome: '7 dias' },
  { id: 'todos', nome: 'Todos' },
]

// Agenda "O que fazer hoje?": lista de eventos gratuitos com filtro de período
export default function ListaEventos({ eventos, periodo, onPeriodo, carregando, erro, onSelecionar, onNovo }) {
  return (
    <section>
      <div className="painel__cabecalho">
        <h2 className="painel__titulo">O que fazer {periodo === 'hoje' ? 'hoje' : 'por aí'}?</h2>
        <button className="botao botao--pequeno" onClick={onNovo}>+ Divulgar evento</button>
      </div>

      {/* Aviso enquanto o banco compartilhado não estiver configurado */}
      {!modoOnline && (
        <p className="aviso">
          Modo de teste: os eventos ficam salvos só neste navegador. Configure o Supabase (veja o README) para
          compartilhar com todos.
        </p>
      )}

      {/* Botões de período */}
      <div className="periodos">
        {PERIODOS.map((p) => (
          <button
            key={p.id}
            className={`periodos__botao ${periodo === p.id ? 'periodos__botao--ativo' : ''}`}
            onClick={() => onPeriodo(p.id)}
          >
            {p.nome}
          </button>
        ))}
      </div>

      {carregando && <p className="painel__dica">Carregando eventos…</p>}
      {erro && <p className="aviso aviso--erro">{erro}</p>}

      {!carregando && !erro && eventos.length === 0 && (
        <p className="painel__dica">Nenhum evento neste período. Que tal divulgar um?</p>
      )}

      <ul className="lista">
        {eventos.map((evento) => (
          <li key={evento.id} className="lista__item">
            <span className={`lista__cor marcador--${evento.categoria}`} />

            {/* Clicar no evento leva o mapa até o local */}
            <button className="lista__nome" onClick={() => onSelecionar(evento.posicao)}>
              <span className="evento__quando">
                {estaAoVivo(evento) && <span className="selo-ao-vivo">● Ao vivo</span>}
                {formatarData(evento.data)} · {formatarHorario(evento)}
              </span>
              {evento.titulo}
              <small>
                {evento.localNome}
                {evento.organizador && ` · por ${evento.organizador}`}
              </small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
