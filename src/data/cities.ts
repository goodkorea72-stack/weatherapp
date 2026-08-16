import type { City } from '../types/weather'

// 전라북도 관심 지역 4개 (시청/군청 중심 좌표 기준)
export const CITIES: City[] = [
  { name: '군산시', lat: 35.9677, lon: 126.7369 },
  { name: '고창군', lat: 35.4344, lon: 126.702 },
  { name: '순창군', lat: 35.3742, lon: 127.1373 },
  { name: '임실군', lat: 35.6178, lon: 127.2792 },
]

export const DEFAULT_CITY: City = CITIES[0] // 군산시

export const CITY_STORAGE_KEY = 'jb-weather-city'
export const CITY_ORDER_STORAGE_KEY = 'jb-weather-city-order'
export const THEME_STORAGE_KEY = 'jb-weather-theme'
