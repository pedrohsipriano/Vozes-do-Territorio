import { CATEGORIAS } from '../data/locais'
import './Painel.css'

// Seletor de categoria compartilhado: filtra o mapa, a lista de locais e os eventos
export default function FiltroCategoria({ valor, onChange }) {
  return (
    <select
      className="lista__filtro"
      aria-label="Filtrar por categoria"
      value={valor}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="todas">Todas as categorias</option>
      {CATEGORIAS.map((c) => (
        <option key={c.id} value={c.id}>{c.nome}</option>
      ))}
    </select>
  )
}
