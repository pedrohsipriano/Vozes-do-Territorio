import { useState } from "react";
import { CATEGORIAS } from "../data/locais";
import "./Painel.css";

// Estado inicial do formulário
const VAZIO = {
  nome: "",
  categoria: CATEGORIAS[0].id,
  regiao: "",
  endereco: "",
  descricao: "",
};

// Formulário para cadastrar um novo local a partir do ponto clicado no mapa
export default function FormLocal({ posicao, onSalvar, onCancelar }) {
  const [dados, setDados] = useState(VAZIO);
  // Controle do envio (o salvamento no banco pode demorar ou falhar)
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  // Atualiza o campo alterado mantendo os demais
  const alterar = (e) =>
    setDados({ ...dados, [e.target.name]: e.target.value });

  // Valida e envia o novo local para o componente pai
  const enviar = async (e) => {
    e.preventDefault();
    setErro(null);
    if (!posicao || !dados.nome.trim()) return;

    setEnviando(true);
    try {
      await onSalvar({
        nome: dados.nome.trim(),
        categoria: dados.categoria,
        regiao: dados.regiao.trim(),
        endereco: dados.endereco.trim(),
        descricao: dados.descricao.trim(),
        posicao,
      });
      setDados(VAZIO);
    } catch {
      setErro("Não foi possível salvar o local. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  };

  // Sem ponto selecionado, apenas orienta o usuário
  if (!posicao) {
    return (
      <p className="painel__dica">
        Clique no mapa para adicionar um novo local cultural.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={enviar}>
      <h2 className="painel__titulo">Novo local</h2>
      <small className="form__coords">
        {posicao[0].toFixed(5)}, {posicao[1].toFixed(5)}
      </small>

      {/* Os limites de tamanho seguem as regras da tabela "locais" (supabase/schema.sql) */}
      <input
        name="nome"
        placeholder="Nome do local *"
        value={dados.nome}
        onChange={alterar}
        minLength={3}
        maxLength={120}
        required
      />

      <select name="categoria" value={dados.categoria} onChange={alterar}>
        {CATEGORIAS.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>

      <input
        name="regiao"
        placeholder="Região administrativa (ex.: Ceilândia)"
        value={dados.regiao}
        onChange={alterar}
        maxLength={80}
      />

      <input
        name="endereco"
        placeholder="Endereço (ex.: QNN 32, Área Especial G)"
        value={dados.endereco}
        onChange={alterar}
        maxLength={200}
      />

      <textarea
        name="descricao"
        placeholder="Descrição"
        rows={3}
        value={dados.descricao}
        onChange={alterar}
        maxLength={1000}
      />

      {erro && <p className="aviso aviso--erro">{erro}</p>}

      <div className="form__acoes">
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? "Salvando…" : "Salvar"}
        </button>
        <button
          type="button"
          className="botao botao--secundario"
          onClick={onCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
