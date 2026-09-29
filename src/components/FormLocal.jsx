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

  // Atualiza o campo alterado mantendo os demais
  const alterar = (e) =>
    setDados({ ...dados, [e.target.name]: e.target.value });

  // Valida e envia o novo local para o componente pai
  const enviar = (e) => {
    e.preventDefault();
    if (!posicao || !dados.nome.trim()) return;
    onSalvar({ ...dados, nome: dados.nome.trim(), posicao });
    setDados(VAZIO);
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

      <input
        name="nome"
        placeholder="Nome do local *"
        value={dados.nome}
        onChange={alterar}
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
      />

      <input
        name="endereco"
        placeholder="Endereço (ex.: QNN 32, Área Especial G)"
        value={dados.endereco}
        onChange={alterar}
      />

      <textarea
        name="descricao"
        placeholder="Descrição"
        rows={3}
        value={dados.descricao}
        onChange={alterar}
      />

      <div className="form__acoes">
        <button type="submit" className="botao">
          Salvar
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
