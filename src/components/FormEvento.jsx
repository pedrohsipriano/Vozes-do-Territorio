import { useState } from 'react'
import { dataISO } from '../utils/datas'
import './Painel.css'

// Estado inicial do formulário (data já sugerida como hoje)
const vazio = () => ({
  localId: '',
  titulo: '',
  data: dataISO(),
  horaInicio: '',
  horaFim: '',
  organizador: '',
  descricao: '',
  gratuito: false,
})

// Formulário para a comunidade divulgar um evento gratuito em um local do mapa
export default function FormEvento({ locais, onSalvar, onCancelar }) {
  const [dados, setDados] = useState(vazio)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)

  // Atualiza o campo alterado (checkbox usa "checked" em vez de "value")
  const alterar = (e) => {
    const { name, value, type, checked } = e.target
    setDados({ ...dados, [name]: type === 'checkbox' ? checked : value })
  }

  // Locais em ordem alfabética para facilitar a busca no seletor
  const locaisOrdenados = [...locais].sort((a, b) => a.nome.localeCompare(b.nome))

  // Valida e envia o evento
  const enviar = async (e) => {
    e.preventDefault()
    setErro(null)

    if (dados.horaFim && dados.horaFim <= dados.horaInicio) {
      setErro('O horário de término deve ser depois do início.')
      return
    }

    // Copia nome, categoria e posição do local para o evento
    // (assim o evento aparece para todos, mesmo que o local tenha sido criado só neste navegador)
    const local = locais.find((l) => String(l.id) === dados.localId)

    setEnviando(true)
    try {
      await onSalvar({
        titulo: dados.titulo.trim(),
        descricao: dados.descricao.trim(),
        organizador: dados.organizador.trim(),
        data: dados.data,
        horaInicio: dados.horaInicio,
        horaFim: dados.horaFim,
        localNome: local.nome,
        categoria: local.categoria,
        posicao: local.posicao,
      })
      setDados(vazio())
    } catch {
      setErro('Não foi possível salvar o evento. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="form" onSubmit={enviar}>
      <h2 className="painel__titulo">Divulgar evento gratuito</h2>

      <input name="titulo" placeholder="Nome do evento *" value={dados.titulo} onChange={alterar} required maxLength={120} />

      <select name="localId" value={dados.localId} onChange={alterar} required>
        <option value="">Onde vai ser? *</option>
        {locaisOrdenados.map((l) => (
          <option key={l.id} value={l.id}>{l.nome}</option>
        ))}
      </select>
      <small className="form__coords">Não achou o local? Cadastre-o antes na aba "Locais".</small>

      <label className="form__rotulo">
        Data *
        <input type="date" name="data" value={dados.data} min={dataISO()} onChange={alterar} required />
      </label>

      <div className="form__linha">
        <label className="form__rotulo">
          Início *
          <input type="time" name="horaInicio" value={dados.horaInicio} onChange={alterar} required />
        </label>
        <label className="form__rotulo">
          Término
          <input type="time" name="horaFim" value={dados.horaFim} onChange={alterar} />
        </label>
      </div>

      <input name="organizador" placeholder="Quem organiza (coletivo, artista…)" value={dados.organizador} onChange={alterar} maxLength={120} />

      <textarea name="descricao" placeholder="Conte como vai ser o evento" rows={3} value={dados.descricao} onChange={alterar} maxLength={1000} />

      {/* A agenda é só para eventos gratuitos: confirmação obrigatória */}
      <label className="form__check">
        <input type="checkbox" name="gratuito" checked={dados.gratuito} onChange={alterar} required />
        Confirmo que o evento é gratuito e aberto ao público
      </label>

      {erro && <p className="aviso aviso--erro">{erro}</p>}

      <div className="form__acoes">
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? 'Salvando…' : 'Publicar'}
        </button>
        <button type="button" className="botao botao--secundario" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
