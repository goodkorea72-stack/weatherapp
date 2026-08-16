import { useEffect, useState } from 'react'
import { CurrentWeather } from './components/CurrentWeather'
import { DailyForecast } from './components/DailyForecast'
import { HourlyForecast } from './components/HourlyForecast'
import { RegionSelector } from './components/RegionSelector'
import { ThemeToggle } from './components/ThemeToggle'
import { WeatherDetail } from './components/WeatherDetail'
import { CITIES, CITY_ORDER_STORAGE_KEY, CITY_STORAGE_KEY } from './data/cities'
import { useWeather } from './hooks/useWeather'
import type { City } from './types/weather'

/** 저장된 버튼 순서를 불러온다. 잘못된 값이면 기본 순서. */
function loadOrder(): City[] {
  try {
    const raw = localStorage.getItem(CITY_ORDER_STORAGE_KEY)
    if (raw) {
      const names = JSON.parse(raw) as string[]
      const ordered = names
        .map((name) => CITIES.find((c) => c.name === name))
        .filter((c): c is City => Boolean(c))
      if (ordered.length === CITIES.length) return ordered
    }
  } catch {
    // 저장값이 손상된 경우 기본 순서 사용
  }
  return [...CITIES]
}

function getInitialCity(fallback: City): City {
  const stored = localStorage.getItem(CITY_STORAGE_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as Partial<City>
      if (typeof parsed.name === 'string') {
        // 저장된 도시가 현재 4개 지역에 있으면 사용, 아니면 기본
        const match = CITIES.find((c) => c.name === parsed.name)
        if (match) return match
      }
    } catch {
      // 저장값이 손상된 경우 기본 도시 사용
    }
  }
  return fallback
}

function App() {
  const [order, setOrder] = useState<City[]>(loadOrder)
  const [city, setCity] = useState<City>(() => getInitialCity(order[0]))
  const { data, loading, error, lastUpdated, refresh } = useWeather(city)

  useEffect(() => {
    localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(city))
  }, [city])

  const handleReorder = (ordered: City[]) => {
    setOrder(ordered)
    localStorage.setItem(
      CITY_ORDER_STORAGE_KEY,
      JSON.stringify(ordered.map((c) => c.name)),
    )
  }

  return (
    <div className="min-h-svh bg-sky-50 text-slate-800 transition-colors dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <header className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">전라북도 날씨</h1>
            {lastUpdated && (
              <p className="text-xs text-slate-400">
                {lastUpdated.toLocaleTimeString('ko-KR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}{' '}
                갱신
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refresh}
              className="rounded-full bg-white px-3.5 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              ↻ 새로고침
            </button>
            <ThemeToggle />
          </div>
        </header>

        <RegionSelector cities={order} selected={city} onSelect={setCity} onReorder={handleReorder} />

        <main className="mt-4 space-y-4">
          {loading && !data && (
            <div className="rounded-3xl bg-white p-10 text-center text-slate-400 shadow-sm dark:bg-slate-800">
              <p className="text-3xl">🌤️</p>
              <p className="mt-2 text-sm">날씨 정보를 불러오는 중...</p>
            </div>
          )}

          {error && !data && (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm dark:bg-slate-800">
              <p className="text-3xl">⚠️</p>
              <p className="mt-2 font-medium text-rose-500">{error}</p>
              <button
                type="button"
                onClick={refresh}
                className="mt-4 rounded-full bg-sky-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700"
              >
                다시 시도
              </button>
            </div>
          )}

          {data && (
            <>
              <CurrentWeather city={city} data={data} />
              <HourlyForecast data={data} />
              <DailyForecast data={data} />
              <WeatherDetail data={data} />
            </>
          )}
        </main>

        <footer className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          데이터: Open-Meteo (CC BY 4.0) · 군산·고창·순창·임실
        </footer>
      </div>
    </div>
  )
}

export default App
