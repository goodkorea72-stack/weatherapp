import type { OpenMeteoResponse } from '../types/weather'
import { formatDayLabel, formatTemp } from '../lib/format'
import { WeatherIcon } from './WeatherIcon'

export function DailyForecast({ data }: { data: OpenMeteoResponse }) {
  const { daily } = data

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">주간 예보</h3>
      <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-700">
        {daily.time.map((day, i) => (
          <li key={day} className="flex items-center gap-3 py-3">
            <span className="w-10 shrink-0 text-sm font-medium">{formatDayLabel(day, i)}</span>
            <WeatherIcon code={daily.weather_code[i]} size="sm" />
            <span className="flex-1 text-xs text-slate-500 dark:text-slate-400">
              강수 {daily.precipitation_probability_max[i] ?? 0}%
            </span>
            <span className="text-sm whitespace-nowrap">
              <span className="text-slate-400 dark:text-slate-500">
                {formatTemp(daily.temperature_2m_min[i])}
              </span>
              <span className="mx-1.5 text-slate-300 dark:text-slate-600">/</span>
              <span className="font-semibold">{formatTemp(daily.temperature_2m_max[i])}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
