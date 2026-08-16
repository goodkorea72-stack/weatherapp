// Open-Meteo API 응답 타입 정의

export interface City {
  name: string
  lat: number
  lon: number
}

export interface CurrentUnits {
  time: string
  interval: string
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  is_day: string
  precipitation: string
  weather_code: string
  wind_speed_10m: string
}

export interface CurrentWeather {
  time: string
  interval: number
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  precipitation: number
  weather_code: number
  wind_speed_10m: number
}

export interface HourlyUnits {
  time: string
  temperature_2m: string
  precipitation_probability: string
  precipitation: string
  weather_code: string
}

export interface HourlyWeather {
  time: string[]
  temperature_2m: number[]
  precipitation_probability: (number | null)[]
  precipitation: number[]
  weather_code: number[]
}

export interface DailyUnits {
  time: string
  weather_code: string
  temperature_2m_max: string
  temperature_2m_min: string
  precipitation_probability_max: string
  precipitation_sum: string
  sunrise: string
  sunset: string
}

export interface DailyWeather {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_probability_max: (number | null)[]
  precipitation_sum: number[]
  sunrise: string[]
  sunset: string[]
}

export interface OpenMeteoResponse {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: CurrentUnits
  current: CurrentWeather
  hourly_units: HourlyUnits
  hourly: HourlyWeather
  daily_units: DailyUnits
  daily: DailyWeather
}
