import { useState } from 'react'
import { CATEGORIAS } from '../data/locais'
import { buscarEndereco } from '../services/geocodificacao'
import { dataISO } from '../utils/datas'
import './Painel.css'

// Formas de informar onde será o evento
const MODOS = [
  { id: 'endereco', nome: 'Digitar endereço' },
  { id: 'lista', nome: 'Escolher da lista' },
]

// Estado inicial do formulário (data já sugerida como hoje)
const vazio = () => ({
  localId: '',
  endereco: '',
  nomeLugar: '',
  categoria: 'outro',
  titulo: '',
  data: dataISO(),
  horaInicio: '',
  horaFim: '',
  organizador: '',
  descricao: '',
  gratuito: false,
})

// Formulário para a comunidade divulgar um evento gratuito.
// "modo", "posicaoMapa" e "onPosicao" vêm do App porque o clique no mapa também define o ponto.
export default function FormEvento({ locais, modo, onModo, posicaoMapa, onPosicao, onSalvar, onCancelar }) {
  const [dados, setDados] = useState(vazio)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)

  // Estado da busca de endereço
  const [resultados, setResultados] = useState([])
  const [buscando, setBuscando] = useState(false)
  const [avisoBusca, setAvisoBusca] = useState(null)

  // Atualiza o campo alterado (checkbox usa "checked" em vez de "value")
  const alterar = (e) => {
    const { name, value, type, checked } = e.target
    setDados({ ...dados, [name]: type === 'checkbox' ? checked : value })
  }

  // Locais em ordem alfabética para facilitar a busca no seletor
  const locaisOrdenados = [...locais].sort((a, b) => a.nome.localeCompare(b.nome))

  // Troca entre "endereço" e "lista", limpando o ponto marcado
  const trocarModo = (novoModo) => {
    onModo(novoModo)
    onPosicao(null)
    setResultados([])
    setAvisoBusca(null)
  }

  // Busca o endereço digitado no OpenStreetMap
  const buscar = async () => {
    if (dados.endereco.trim().length < 3) return
    setBuscando(true)
    setAvisoBusca(null)
    try {
      const encontrados = await buscarEndereco(dados.endereco.trim())
      setResultados(encontrados)
      // Com um único resultado, já marca no mapa
      if (encontrados.length === 1) onPosicao(encontrados[0].posicao)
      if (encontrados.length === 0) {
        setAvisoBusca('Endereço não encontrado. Tente outro jeito de escrever ou clique no mapa para marcar o local.')
      }
    } catch {
      setAvisoBusca('Não foi possível buscar agora. Clique no mapa para marcar o local.')
    } finally {
      setBuscando(false)
    }
  }

  // Enter no campo de endereço busca em vez de enviar o formulário
  const enterBusca = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      buscar()
    }
  }

  // Monta os dados do lugar conforme o modo escolhido
  const montarLugar = () => {
    if (modo === 'lista') {
      // Copia os dados do local (assim o evento aparece para todos,
      // mesmo que o local tenha sido criado só neste navegador)
      const local = locais.find((l) => String(l.id) === dados.localId)
      return {
        localNome: local.nome,
        endereco: local.endereco ?? '',
        categoria: local.categoria,
        posicao: local.posicao,
      }
    }
    return {
      localNome: dados.nomeLugar.trim() || dados.endereco.trim(),
      endereco: dados.endereco.trim(),
      categoria: dados.categoria,
      posicao: posicaoMapa,
    }
  }

  // Valida e envia o evento
  const enviar = async (e) => {
    e.preventDefault()
    setErro(null)

    if (modo === 'endereco' && !posicaoMapa) {
      setErro('Busque o endereço ou clique no mapa para marcar onde será o evento.')
      return
    }
    if (dados.horaFim && dados.horaFim <= dados.horaInicio) {
      setErro('O horário de término deve ser depois do início.')
      return
    }

    setEnviando(true)
    try {
      await onSalvar({
        titulo: dados.titulo.trim(),
        descricao: dados.descricao.trim(),
        organizador: dados.organizador.trim(),
        data: dados.data,
        horaInicio: dados.horaInicio,
        horaFim: dados.horaFim,
        ...montarLugar(),
      })
      setDados(vazio())
      setResultados([])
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

      {/* ===== Onde vai ser? ===== */}
      <span className="form__rotulo">Onde vai ser? *</span>
      <div className="pilulas">
        {MODOS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`pilulas__botao ${modo === m.id ? 'pilulas__botao--ativo' : ''}`}
            onClick={() => trocarModo(m.id)}
          >
            {m.nome}
          </button>
        ))}
      </div>

      {modo === 'lista' ? (
        <select name="localId" value={dados.localId} onChange={alterar} required>
          <option value="">Escolha um local do mapa</option>
          {locaisOrdenados.map((l) => (
            <option key={l.id} value={l.id}>{l.nome}</option>
          ))}
        </select>
      ) : (
        <>
          <div className="form__linha">
            <input
              name="endereco"
              placeholder="Ex.: QNN 32, Ceilândia"
              value={dados.endereco}
              onChange={alterar}
              onKeyDown={enterBusca}
              required
              maxLength={200}
            />
            <button type="button" className="botao botao--pequeno" onClick={buscar} disabled={buscando}>
              {buscando ? '…' : 'Buscar'}
            </button>
          </div>

          {/* Resultados da busca: clicar marca o ponto no mapa */}
          {resultados.length > 1 && (
            <ul className="resultados">
              {resultados.map((r) => (
                <li key={r.id}>
                  <button type="button" className="resultados__item" onClick={() => onPosicao(r.posicao)}>
                    {r.nome}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {avisoBusca && <p className="aviso">{avisoBusca}</p>}

          <small className="form__coords">
            {posicaoMapa
              ? '✔ Local marcado no mapa. Se não estiver certo, clique no ponto exato.'
              : 'Busque o endereço ou clique direto no mapa.'}
          </small>

          <input name="nomeLugar" placeholder="Nome do lugar (ex.: Praça do Cidadão)" value={dados.nomeLugar} onChange={alterar} maxLength={120} />

          <select name="categoria" value={dados.categoria} onChange={alterar} aria-label="Categoria do evento">
            {CATEGORIAS.map((c) => (
              <option key={c.id} value={c.id}>{c.nome}</option>
            ))}
          </select>
        </>
      )}

      {/* ===== Quando? ===== */}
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
