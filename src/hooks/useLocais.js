import { useEffect, useState } from 'react'
import { LOCAIS_INICIAIS } from '../data/locais'

// Chaves usadas para salvar os dados no navegador
const CHAVE_STORAGE = 'vozes-do-territorio:locais'
const CHAVE_REMOVIDOS = 'vozes-do-territorio:removidos'

// Lê um JSON do localStorage com segurança (retorna "padrao" em caso de erro)
function lerStorage(chave, padrao) {
  try {
    const salvo = localStorage.getItem(chave)
    return salvo ? JSON.parse(salvo) : padrao
  } catch {
    return padrao
  }
}

// Grava um JSON no localStorage ignorando falhas (ex.: modo privado)
function gravarStorage(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch {
    // Sem armazenamento disponível: o mapa funciona só durante a sessão
  }
}

// Carrega os locais salvos e acrescenta os locais iniciais novos
// (que ainda não estão salvos e que o usuário não removeu)
function carregarLocais() {
  const salvos = lerStorage(CHAVE_STORAGE, null)
  if (!salvos) return LOCAIS_INICIAIS

  const removidos = lerStorage(CHAVE_REMOVIDOS, [])
  const idsSalvos = new Set(salvos.map((l) => l.id))

  // Locais iniciais salvos são atualizados com os dados mais recentes do código
  const atualizados = salvos.map((l) => LOCAIS_INICIAIS.find((i) => i.id === l.id) ?? l)
  const novos = LOCAIS_INICIAIS.filter((l) => !idsSalvos.has(l.id) && !removidos.includes(l.id))

  return [...atualizados, ...novos]
}

// Hook que centraliza a lista de locais e as ações sobre ela
export function useLocais() {
  const [locais, setLocais] = useState(carregarLocais)

  // Sempre que a lista mudar, persiste no localStorage
  useEffect(() => {
    gravarStorage(CHAVE_STORAGE, locais)
  }, [locais])

  // Adiciona um novo local gerando um id único
  const adicionarLocal = (local) => {
    setLocais((atual) => [...atual, { ...local, id: Date.now() }])
  }

  // Remove um local pelo id e registra a remoção
  // (para que um local inicial removido não volte a aparecer)
  const removerLocal = (id) => {
    setLocais((atual) => atual.filter((l) => l.id !== id))
    const removidos = lerStorage(CHAVE_REMOVIDOS, [])
    gravarStorage(CHAVE_REMOVIDOS, [...removidos, id])
  }

  return { locais, adicionarLocal, removerLocal }
}
