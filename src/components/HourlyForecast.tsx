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
      precip: hourly.precipitation[idx] ?? 0,
      code: hourly.weather_code[idx],
    }
  })

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">시간별 강우량 (24시간)</h3>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
        {items.map((item) => {
          const rainy = item.pop >= 50 || item.precip >= 0.5
          return (
            <div
              key={item.time}
              className={`flex min-w-20 shrink-0 flex-col items-center gap-1.5 rounded-2xl px-2 py-3 ${
                rainy
                  ? 'bg-sky-100 ring-1 ring-sky-300 dark:bg-sky-900/60 dark:ring-sky-700'
                  : 'bg-slate-50 dark:bg-slate-700/40'
              }`}
            >
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {formatHourLabel(item.time)}
              </span>
              <WeatherIcon code={item.code} size="md" />
              <span
                className={`text-xl font-bold leading-none ${
                  rainy ? 'text-sky-700 dark:text-sky-300' : 'text-slate-500 dark:text-slate-300'
                }`}
              >
                {rainy ? '☔' : '·'} {item.pop}%
              </span>
              <span
                className={`text-sm font-bold ${
                  rainy ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.precip.toFixed(1)}mm
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">{formatTemp(item.temp)}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
