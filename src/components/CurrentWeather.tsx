import type { City, OpenMeteoResponse } from '../types/weather'
import { formatDate, formatTemp } from '../lib/format'
import { getWeatherInfo, isRainy } from '../lib/weatherCode'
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
  const todayPop = daily.precipitation_probability_max[0] ?? 0
  const todayRain = daily.precipitation_sum[0] ?? 0
  const rainy =
    todayPop >= 50 || todayRain >= 0.5 || isRainy(current.weather_code)

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white shadow-lg sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{city.name}</h2>
          <p className="mt-0.5 text-sm text-sky-100">{formatDate(daily.time[0])}</p>
        </div>
        <WeatherIcon code={current.weather_code} isDay={current.is_day === 1} size="lg" />
      </div>

      {/* 비냐 해냐 — 핵심 배너 */}
      <div
        className={`mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 ${
          rainy ? 'bg-sky-900/50' : 'bg-white/15'
        }`}
      >
        <span className="text-3xl">{rainy ? '☔' : '🌤️'}</span>
        <div>
          <p className="text-lg font-bold sm:text-xl">{rainy ? '비 소식이 있어요' : '비는 안 와요'}</p>
          <p className="text-sm font-medium text-sky-100">지금: {info.label}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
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

      {/* 오늘 강수 핵심 정보 — 크게 */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/15 p-4 text-center">
          <p className="text-xs text-sky-100">오늘 강수확률</p>
          <p className="mt-1 text-3xl font-bold sm:text-4xl">
            {todayPop}
            <span className="text-lg font-medium">%</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white/15 p-4 text-center">
          <p className="text-xs text-sky-100">오늘 예상 강수량</p>
          <p className="mt-1 text-3xl font-bold sm:text-4xl">
            {todayRain.toFixed(1)}
            <span className="text-lg font-medium">mm</span>
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-sky-300/40 pt-4 text-sm">
        <div>
          <dt className="text-sky-100">습도</dt>
          <dd className="mt-0.5 font-semibold">{current.relative_humidity_2m}%</dd>
        </div>
        <div>
          <dt className="text-sky-100">바람</dt>
          <dd className="mt-0.5 font-semibold">{Math.round(current.wind_speed_10m)} km/h</dd>
        </div>
        <div>
          <dt className="text-sky-100">지금 비</dt>
          <dd className="mt-0.5 font-semibold">
            {current.precipitation > 0 ? `${current.precipitation.toFixed(1)} mm` : '없음'}
          </dd>
        </div>
      </dl>
    </section>
  )
}
