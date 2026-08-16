import type { OpenMeteoResponse } from '../types/weather'
import { formatDayLabel, formatTemp } from '../lib/format'
import { WeatherIcon } from './WeatherIcon'

export function DailyForecast({ data }: { data: OpenMeteoResponse }) {
  const { daily } = data

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">주간 예보 (7일)</h3>
      <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7 sm:gap-3">
        {daily.time.map((day, i) => {
          const pop = daily.precipitation_probability_max[i] ?? 0
          const rainy = pop >= 50
          return (
            <li
              key={day}
              className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center ${
                rainy
                  ? 'bg-sky-50 ring-1 ring-sky-200 dark:bg-sky-900/50 dark:ring-sky-800'
                  : 'bg-slate-50 dark:bg-slate-700/40'
              }`}
            >
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {formatDayLabel(day, i)}
              </span>
              <WeatherIcon code={daily.weather_code[i]} size="lg" />
              <span className="text-lg font-bold leading-tight">
                {formatTemp(daily.temperature_2m_max[i])}
              </span>
              <span className="text-sm text-slate-400 dark:text-slate-500">
                {formatTemp(daily.temperature_2m_min[i])}
              </span>
              <span
                className={`mt-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${
                  rainy
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-200 text-slate-600 dark:bg-slate-600 dark:text-slate-300'
                }`}
              >
                {rainy ? '☔' : '🌤️'} {pop}%
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
