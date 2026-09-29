import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CENTRO_DF, ZOOM_INICIAL, CATEGORIAS } from '../data/locais'
import { estaAoVivo, formatarData, formatarHorario } from '../utils/datas'
import './Mapa.css'

// Cria um ícone em HTML/CSS com a cor da categoria (classe "marcador--<categoria>")
function criarIcone(categoria) {
  return L.divIcon({
    className: `marcador marcador--${categoria}`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -12],
  })
}

// Ícone do ponto temporário escolhido pelo usuário antes de salvar
const iconeNovo = L.divIcon({
  className: 'marcador marcador--novo',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
})

// Ícone de evento: fica "pendurado" acima e à direita do marcador do local,
// para não esconder o local. Eventos acontecendo agora ganham animação.
function criarIconeEvento(aoVivo) {
  return L.divIcon({
    className: `marcador-evento ${aoVivo ? 'marcador-evento--ao-vivo' : ''}`,
    html: '🎉',
    iconSize: [26, 26],
    iconAnchor: [-2, 30],
    popupAnchor: [13, -30],
  })
}

// Retorna o nome legível de uma categoria
const nomeCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nome ?? id

// Captura cliques no mapa e devolve a coordenada para o componente pai
// (sem "onClique", os cliques são ignorados)
function CapturaClique({ onClique }) {
  useMapEvents({
    click: (e) => onClique?.([e.latlng.lat, e.latlng.lng]),
  })
  return null
}

// Move a câmera do mapa até o local selecionado na lista
function VoarPara({ posicao }) {
  const mapa = useMap()
  useEffect(() => {
    if (posicao) mapa.flyTo(posicao, 15)
  }, [posicao, mapa])
  return null
}

export default function Mapa({ locais, eventos, novaPosicao, onCliqueMapa, focoPosicao }) {
  return (
    <MapContainer center={CENTRO_DF} zoom={ZOOM_INICIAL} className="mapa">
      {/* Camada de mapa gratuita do OpenStreetMap */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <CapturaClique onClique={onCliqueMapa} />
      <VoarPara posicao={focoPosicao} />

      {/* Marcadores dos locais cadastrados */}
      {locais.map((local) => (
        <Marker key={local.id} position={local.posicao} icon={criarIcone(local.categoria)}>
          <Popup>
            <strong>{local.nome}</strong>
            <br />
            <em>{nomeCategoria(local.categoria)} · {local.regiao}</em>
            {/* Endereço é opcional (locais antigos podem não ter) */}
            {local.endereco && <p className="mapa__popup-endereco">📍 {local.endereco}</p>}
            {/* Locais que não puderam ser confirmados no OpenStreetMap */}
            {local.aproximado && <p className="mapa__popup-aviso">⚠️ Localização aproximada</p>}
            {local.descricao && <p className="mapa__popup-desc">{local.descricao}</p>}
          </Popup>
        </Marker>
      ))}

      {/* Marcadores dos eventos do período escolhido na agenda */}
      {eventos.map((evento) => {
        const aoVivo = estaAoVivo(evento)
        return (
          <Marker
            key={`evento-${evento.id}`}
            position={evento.posicao}
            icon={criarIconeEvento(aoVivo)}
            zIndexOffset={1000}
          >
            <Popup>
              {aoVivo && <span className="selo-ao-vivo">● Ao vivo</span>}
              <strong>{evento.titulo}</strong>
              <br />
              <em>
                {formatarData(evento.data)} · {formatarHorario(evento)} · Gratuito
              </em>
              <p className="mapa__popup-endereco">
                📍 {evento.localNome}
                {/* Mostra o endereço só quando ele traz informação a mais que o nome */}
                {evento.endereco && evento.endereco !== evento.localNome && ` · ${evento.endereco}`}
              </p>
              {evento.organizador && <p className="mapa__popup-desc">Organização: {evento.organizador}</p>}
              {evento.descricao && <p className="mapa__popup-desc">{evento.descricao}</p>}
            </Popup>
          </Marker>
        )
      })}

      {/* Marcador temporário do ponto clicado */}
      {novaPosicao && <Marker position={novaPosicao} icon={iconeNovo} />}
    </MapContainer>
  )
}
