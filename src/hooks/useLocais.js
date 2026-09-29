import { useEffect, useState } from 'react'
import { LOCAIS_INICIAIS } from '../data/locais'

// Chave usada para salvar os locais no navegador
const CHAVE_STORAGE = 'vozes-do-territorio:locais'

// Lê os locais salvos; se não houver (ou der erro), usa os locais de exemplo
function carregarLocais() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    return salvo ? JSON.parse(salvo) : LOCAIS_INICIAIS
  } catch {
    return LOCAIS_INICIAIS
  }
}

// Hook que centraliza a lista de locais e as ações sobre ela
export function useLocais() {
  const [locais, setLocais] = useState(carregarLocais)

  // Sempre que a lista mudar, persiste no localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(locais))
    } catch {
      // Ignora falhas de armazenamento (ex.: modo privado)
    }
  }, [locais])

  // Adiciona um novo local gerando um id único
  const adicionarLocal = (local) => {
    setLocais((atual) => [...atual, { ...local, id: Date.now() }])
  }

  // Remove um local pelo id
  const removerLocal = (id) => {
    setLocais((atual) => atual.filter((l) => l.id !== id))
  }

  return { locais, adicionarLocal, removerLocal }
}
