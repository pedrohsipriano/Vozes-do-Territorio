import { useCallback, useEffect, useState } from 'react'
import { LOCAIS_INICIAIS } from '../data/locais'
import { listarLocais, criarLocal, ouvirNovosLocais } from '../services/locaisService'

// Ids dos locais que a pessoa ocultou neste navegador
const CHAVE_REMOVIDOS = 'vozes-do-territorio:removidos'

// Lê a lista de ocultos com segurança (lista vazia em caso de erro)
function lerRemovidos() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_REMOVIDOS)) ?? []
  } catch {
    return []
  }
}

// Grava a lista de ocultos ignorando falhas (ex.: modo privado)
function gravarRemovidos(ids) {
  try {
    localStorage.setItem(CHAVE_REMOVIDOS, JSON.stringify(ids))
  } catch {
    // Sem armazenamento disponível: vale só durante a sessão
  }
}

// Hook que junta os locais iniciais (código) com os cadastrados pela comunidade
// (Supabase ou, no modo de teste, o navegador) e mantém a lista atualizada
export function useLocais() {
  const [cadastrados, setCadastrados] = useState([])
  const [removidos, setRemovidos] = useState(lerRemovidos)
  const [erro, setErro] = useState(null)

  // Inclui um local na lista sem duplicar
  // (o local que eu mesmo cadastro também chega pelo tempo real)
  const incluir = useCallback((local) => {
    setCadastrados((atual) => (atual.some((l) => l.id === local.id) ? atual : [...atual, local]))
  }, [])

  // Carga inicial + escuta de novos locais em tempo real
  useEffect(() => {
    listarLocais()
      .then(setCadastrados)
      .catch(() => setErro('Não foi possível carregar os locais cadastrados pela comunidade.'))

    return ouvirNovosLocais(incluir)
  }, [incluir])

  // Sempre que a lista de ocultos mudar, persiste no localStorage
  useEffect(() => {
    gravarRemovidos(removidos)
  }, [removidos])

  // Lista final: iniciais + cadastrados, sem os ocultos neste navegador
  const locais = [...LOCAIS_INICIAIS, ...cadastrados].filter((l) => !removidos.includes(l.id))

  // Salva (no banco ou no navegador) e já mostra na lista
  const adicionarLocal = async (local) => {
    incluir(await criarLocal(local))
  }

  // Oculta um local só neste navegador. Ninguém apaga locais pelo site:
  // a moderação é feita no painel do Supabase (Table Editor → locais)
  const removerLocal = (id) => {
    setRemovidos((atual) => [...atual, id])
  }

  return { locais, erro, adicionarLocal, removerLocal }
}
