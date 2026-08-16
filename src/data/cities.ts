import type { City } from '../types/weather'

// 전라북도 14개 시군 (시청/군청 중심 좌표 기준)
export const CITIES: City[] = [
  { name: '전주시', lat: 35.8242, lon: 127.148 },
  { name: '군산시', lat: 35.9677, lon: 126.7369 },
  { name: '익산시', lat: 35.9483, lon: 126.9578 },
  { name: '정읍시', lat: 35.5699, lon: 126.8562 },
  { name: '남원시', lat: 35.4163, lon: 127.3905 },
  { name: '김제시', lat: 35.8036, lon: 126.8809 },
  { name: '완주군', lat: 35.843, lon: 127.1417 },
  { name: '고창군', lat: 35.4344, lon: 126.702 },
  { name: '부안군', lat: 35.7315, lon: 126.733 },
  { name: '임실군', lat: 35.6178, lon: 127.2792 },
  { name: '순창군', lat: 35.3742, lon: 127.1373 },
  { name: '진안군', lat: 35.7922, lon: 127.4251 },
  { name: '무주군', lat: 36.0068, lon: 127.6607 },
  { name: '장수군', lat: 35.6474, lon: 127.5211 },
]

export const DEFAULT_CITY: City = CITIES[0] // 전주시

export const CITY_STORAGE_KEY = 'jb-weather-city'
export const THEME_STORAGE_KEY = 'jb-weather-theme'
