import { useCallback, useEffect, useState } from 'react'
import { listarEventos, criarEvento, ouvirNovosEventos } from '../services/eventosService'
import { ordenarEventos } from '../utils/datas'

// Intervalo para reavaliar "Ao vivo" / "Hoje" enquanto a página fica aberta
const UM_MINUTO = 60 * 1000

// Hook que carrega a agenda de eventos e a mantém atualizada
export function useEventos() {
  const [eventos, setEventos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  // Contador que força uma nova renderização a cada minuto
  const [, setTique] = useState(0)

  // Inclui um evento na lista sem duplicar
  // (o evento que eu mesmo cadastro também chega pelo tempo real)
  const incluir = useCallback((evento) => {
    setEventos((atual) =>
      atual.some((e) => e.id === evento.id) ? atual : ordenarEventos([...atual, evento]),
    )
  }, [])

  // Carga inicial + escuta de novos eventos em tempo real
  useEffect(() => {
    listarEventos()
      .then((lista) => setEventos(ordenarEventos(lista)))
      .catch(() => setErro('Não foi possível carregar os eventos.'))
      .finally(() => setCarregando(false))

    return ouvirNovosEventos(incluir)
  }, [incluir])

  // Atualiza a tela a cada minuto (selo "Ao vivo" liga/desliga sozinho)
  useEffect(() => {
    const relogio = setInterval(() => setTique((t) => t + 1), UM_MINUTO)
    return () => clearInterval(relogio)
  }, [])

  // Salva no banco e já mostra na lista
  const adicionarEvento = async (evento) => {
    incluir(await criarEvento(evento))
  }

  return { eventos, carregando, erro, adicionarEvento }
}
