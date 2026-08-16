import type { City, OpenMeteoResponse } from '../types/weather'
import { formatDate, formatTemp } from '../lib/format'
import { getWeatherInfo } from '../lib/weatherCode'
import { WeatherIcon } from './WeatherIcon'

interface CurrentWeatherProps {
  city: City
  data: OpenMeteoResponse
}

export function CurrentWeather({ city, data }: CurrentWeatherProps) {
  const { current, daily } = data
  const info = getWeatherInfo(current.weather_code)
  const todayMax = daily.temperature_2m_max[0]
  const todayMin = daily.temperature_2m_min[0]

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white shadow-lg sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{city.name}</h2>
          <p className="mt-1 text-sm text-sky-100">{formatDate(daily.time[0])}</p>
          <p className="mt-1 font-medium">{info.label}</p>
        </div>
        <WeatherIcon code={current.weather_code} isDay={current.is_day === 1} size="lg" />
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <span className="text-7xl font-extralight leading-none sm:text-8xl">
          {formatTemp(current.temperature_2m)}
        </span>
        <div className="pb-1 text-sky-100">
          <p className="text-sm">체감 {formatTemp(current.apparent_temperature)}</p>
          <p className="text-sm">
            최고 {formatTemp(todayMax)} / 최저 {formatTemp(todayMin)}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-sky-300/40 pt-4 text-sm">
        <div>
          <dt className="text-sky-100">습도</dt>
          <dd className="mt-0.5 font-semibold">{current.relative_humidity_2m}%</dd>
        </div>
        <div>
          <dt className="text-sky-100">바람</dt>
          <dd className="mt-0.5 font-semibold">{Math.round(current.wind_speed_10m)} km/h</dd>
        </div>
        <div>
          <dt className="text-sky-100">강수량</dt>
          <dd className="mt-0.5 font-semibold">{current.precipitation.toFixed(1)} mm</dd>
        </div>
      </dl>
    </section>
  )
}
