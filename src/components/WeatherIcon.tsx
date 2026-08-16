import { getNightIcon, getWeatherInfo } from '../lib/weatherCode'

interface WeatherIconProps {
  code: number
  isDay?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<WeatherIconProps['size']>, string> = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-6xl',
  xl: 'text-8xl',
}

export function WeatherIcon({ code, isDay = true, size = 'md', className = '' }: WeatherIconProps) {
  const info = getWeatherInfo(code)
  const icon = isDay ? info.icon : getNightIcon(info.icon)
  return (
    <span
      role="img"
      aria-label={info.label}
      title={info.label}
      className={`${SIZE_CLASSES[size]} leading-none ${className}`}
    >
      {icon}
    </span>
  )
}
