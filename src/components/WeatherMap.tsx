import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CITIES } from '../data/cities'
import type { City } from '../types/weather'

interface WeatherMapProps {
  selected: City
  onSelect: (city: City) => void
}

// 전라북도 중심 좌표
const MAP_CENTER: [number, number] = [35.68, 127.08]
const MAP_ZOOM = 9

function isDarkTheme(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function WeatherMap({ selected, onSelect }: WeatherMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const tileLayerRef = useRef<L.TileLayer | null>(null)
  const selectedRef = useRef(selected)
  const onSelectRef = useRef(onSelect)

  // 콜백/선택값을 최신 상태로 유지 (마커 이벤트 클로저 대비)
  selectedRef.current = selected
  onSelectRef.current = onSelect

  // 지도 초기화 (1회)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: MAP_CENTER,
      zoom: MAP_ZOOM,
      scrollWheelZoom: false,
    })
    mapRef.current = map

    const setTiles = () => {
      if (tileLayerRef.current) {
        map.removeLayer(tileLayerRef.current)
      }
      const dark = isDarkTheme()
      const url = dark
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
      tileLayerRef.current = L.tileLayer(url, {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      })
      tileLayerRef.current.addTo(map)
    }
    setTiles()

    // 다크모드 토글 시 타일 갱신
    const observer = new MutationObserver(setTiles)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      observer.disconnect()
      map.remove()
      mapRef.current = null
      markersRef.current = []
    }
  }, [])

  // 선택 도시가 바뀔 때 마커 갱신
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    // 기존 마커 제거
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    const sel = selectedRef.current

    CITIES.forEach((city) => {
      const active = city.name === sel.name
      const icon = L.divIcon({
        className: 'weather-map-marker-wrap',
        html: `
          <button type="button" class="weather-map-marker${active ? ' weather-map-marker--active' : ''}">
            ${active ? '📍' : '📌'} ${city.name}
          </button>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      })
      const marker = L.marker([city.lat, city.lon], { icon }).addTo(map)
      marker.on('click', () => onSelectRef.current(city))
      markersRef.current.push(marker)
    })

    // 선택된 도시로 부드럽게 이동
    map.flyTo([sel.lat, sel.lon], Math.max(map.getZoom(), 10), {
      duration: 0.6,
    })
  }, [selected])

  return <div ref={containerRef} className="h-72 w-full sm:h-80" />
}
