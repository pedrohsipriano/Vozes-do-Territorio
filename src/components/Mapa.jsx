import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CENTRO_DF, ZOOM_INICIAL, CATEGORIAS } from '../data/locais'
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

// Retorna o nome legível de uma categoria
const nomeCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nome ?? id

// Captura cliques no mapa e devolve a coordenada para o componente pai
function CapturaClique({ onClique }) {
  useMapEvents({
    click: (e) => onClique([e.latlng.lat, e.latlng.lng]),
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

export default function Mapa({ locais, novaPosicao, onCliqueMapa, focoPosicao }) {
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
            {local.descricao && <p className="mapa__popup-desc">{local.descricao}</p>}
          </Popup>
        </Marker>
      ))}

      {/* Marcador temporário do ponto clicado */}
      {novaPosicao && <Marker position={novaPosicao} icon={iconeNovo} />}
    </MapContainer>
  )
}
