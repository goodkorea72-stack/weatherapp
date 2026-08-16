import type { OpenMeteoResponse } from '../types/weather'
import { formatHourLabel, formatTemp } from '../lib/format'
import { WeatherIcon } from './WeatherIcon'

const HOURS_TO_SHOW = 24

export function HourlyForecast({ data }: { data: OpenMeteoResponse }) {
  const { hourly } = data

  // 현재 시간(정시)부터 24시간 슬라이스
  const currentHour = new Date().getHours()
  let startIndex = hourly.time.findIndex((t) => Number(t.slice(11, 13)) >= currentHour)
  if (startIndex < 0) startIndex = 0

  const items = Array.from({ length: HOURS_TO_SHOW }, (_, i) => {
    const idx = startIndex + i
    return {
      time: hourly.time[idx],
      temp: hourly.temperature_2m[idx],
      pop: hourly.precipitation_probability[idx] ?? 0,
      code: hourly.weather_code[idx],
    }
  })

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">시간별 예보</h3>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {items.map((item) => (
          <div
            key={item.time}
            className="flex min-w-14 shrink-0 flex-col items-center gap-2 rounded-2xl px-2 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50"
          >
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {formatHourLabel(item.time)}
            </span>
            <WeatherIcon code={item.code} size="sm" />
            <span className="text-sm font-semibold">{formatTemp(item.temp)}</span>
            <span className="text-xs text-sky-600 dark:text-sky-400">{item.pop}%</span>
          </div>
        ))}
      </div>
    </section>
  )
}
