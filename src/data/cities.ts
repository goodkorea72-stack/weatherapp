import type { City } from '../types/weather'

// 전라북도 관심 지역 6개 (시청/군청 중심 좌표 기준)
export const CITIES: City[] = [
  { name: '전주시', lat: 35.8242, lon: 127.148 },
  { name: '완주군', lat: 35.843, lon: 127.1417 },
  { name: '김제시', lat: 35.8036, lon: 126.8809 },
  { name: '임실군', lat: 35.6178, lon: 127.2792 },
  { name: '순창군', lat: 35.3742, lon: 127.1373 },
  { name: '익산시', lat: 35.9483, lon: 126.9578 },
]

export const DEFAULT_CITY: City = CITIES[0] // 전주시

export const CITY_STORAGE_KEY = 'jb-weather-city'
export const THEME_STORAGE_KEY = 'jb-weather-theme'
