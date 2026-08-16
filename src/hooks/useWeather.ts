import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWeather } from '../lib/api'
import type { City, OpenMeteoResponse } from '../types/weather'

const CACHE_TTL = 10 * 60 * 1000 // 10분
const REFRESH_INTERVAL = 10 * 60 * 1000 // 10분

interface UseWeatherResult {
  data: OpenMeteoResponse | null
  loading: boolean
  error: string | null
  lastUpdated: Date | null
  refresh: () => void
}

interface CacheEntry {
  data: OpenMeteoResponse
  at: number
}

export function useWeather(city: City): UseWeatherResult {
  const [data, setData] = useState<OpenMeteoResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const cacheRef = useRef(new Map<string, CacheEntry>())

  const refresh = useCallback(async () => {
    const key = `${city.lat.toFixed(4)},${city.lon.toFixed(4)}`
    const cached = cacheRef.current.get(key)
    const now = Date.now()

    // 유효한 캐시가 있으면 재사용 (API 호출 절약)
    if (cached && now - cached.at < CACHE_TTL) {
      setData(cached.data)
      setError(null)
      setLoading(false)
      setLastUpdated(new Date(cached.at))
      return
    }

    setLoading(true)
    setError(null)
    try {
      const result = await fetchWeather(city.lat, city.lon)
      cacheRef.current.set(key, { data: result, at: Date.now() })
      setData(result)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err instanceof Error ? err.message : '날씨 정보를 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }, [city])

  useEffect(() => {
    void refresh()
    const timer = window.setInterval(() => void refresh(), REFRESH_INTERVAL)
    return () => window.clearInterval(timer)
  }, [refresh])

  return { data, loading, error, lastUpdated, refresh }
}
