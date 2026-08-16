import type { OpenMeteoResponse } from '../types/weather'

interface WeatherDetailProps {
  data: OpenMeteoResponse
}

export function WeatherDetail({ data }: WeatherDetailProps) {
  const { current, daily } = data

  const items = [
    { label: '일출', value: daily.sunrise[0].slice(11, 16) },
    { label: '일몰', value: daily.sunset[0].slice(11, 16) },
    { label: '체감온도', value: `${Math.round(current.apparent_temperature)}°C` },
    { label: '습도', value: `${current.relative_humidity_2m}%` },
    { label: '바람', value: `${Math.round(current.wind_speed_10m)} km/h` },
    { label: '강수량', value: `${current.precipitation.toFixed(1)} mm` },
  ]

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
          <p className="mt-1 text-lg font-semibold">{item.value}</p>
        </div>
      ))}
    </section>
  )
}
