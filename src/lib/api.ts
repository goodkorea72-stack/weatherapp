import type { OpenMeteoResponse } from '../types/weather'

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

const CURRENT_PARAMS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
].join(',')

const HOURLY_PARAMS = [
  'temperature_2m',
  'precipitation_probability',
  'precipitation',
  'weather_code',
].join(',')

const DAILY_PARAMS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_probability_max',
  'precipitation_sum',
  'sunrise',
  'sunset',
].join(',')

/**
 * Open-Meteo 현재/시간별/일별 날씨를 한 번에 조회한다.
 * 무료 API — 키 불필요, CORS 지원.
 */
export async function fetchWeather(lat: number, lon: number): Promise<OpenMeteoResponse> {
  const url = new URL(BASE_URL)
  url.searchParams.set('latitude', String(lat))
  url.searchParams.set('longitude', String(lon))
  url.searchParams.set('current', CURRENT_PARAMS)
  url.searchParams.set('hourly', HOURLY_PARAMS)
  url.searchParams.set('daily', DAILY_PARAMS)
  url.searchParams.set('timezone', 'Asia/Seoul')
  url.searchParams.set('forecast_days', '7')

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`날씨 데이터를 불러오지 못했습니다 (HTTP ${res.status})`)
  }
  return (await res.json()) as OpenMeteoResponse
}
