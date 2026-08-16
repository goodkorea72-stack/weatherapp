// WMO 날씨 코드 → 한글 설명 + 아이콘(이모지) 매핑
// 참고: https://open-meteo.com/en/docs (WMO Weather interpretation codes)

export interface WeatherInfo {
  label: string
  icon: string
}

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: '맑음', icon: '☀️' },
  1: { label: '대체로 맑음', icon: '🌤️' },
  2: { label: '구름 조금', icon: '⛅' },
  3: { label: '흐림', icon: '☁️' },
  45: { label: '안개', icon: '🌫️' },
  48: { label: '서리 안개', icon: '🌫️' },
  51: { label: '약한 이슬비', icon: '🌦️' },
  53: { label: '이슬비', icon: '🌦️' },
  55: { label: '강한 이슬비', icon: '🌦️' },
  56: { label: '얼어붙는 이슬비', icon: '🌧️' },
  57: { label: '강한 얼어붙는 이슬비', icon: '🌧️' },
  61: { label: '약한 비', icon: '🌧️' },
  63: { label: '비', icon: '🌧️' },
  65: { label: '강한 비', icon: '🌧️' },
  66: { label: '얼어붙는 비', icon: '🌧️' },
  67: { label: '강한 얼어붙는 비', icon: '🌧️' },
  71: { label: '약한 눈', icon: '🌨️' },
  73: { label: '눈', icon: '🌨️' },
  75: { label: '강한 눈', icon: '❄️' },
  77: { label: '싸락눈', icon: '❄️' },
  80: { label: '약한 소나기', icon: '🌧️' },
  81: { label: '소나기', icon: '🌧️' },
  82: { label: '강한 소나기', icon: '⛈️' },
  85: { label: '소낙눈', icon: '🌨️' },
  86: { label: '강한 소낙눈', icon: '🌨️' },
  95: { label: '뇌우', icon: '⛈️' },
  96: { label: '뇌우·우박', icon: '⛈️' },
  99: { label: '강한 뇌우·우박', icon: '⛈️' },
}

const FALLBACK: WeatherInfo = { label: '알 수 없음', icon: '🌡️' }

export function getWeatherInfo(code: number): WeatherInfo {
  return WEATHER_CODES[code] ?? FALLBACK
}

// 야간에 표시할 아이콘 변환 (맑음 계열만)
const NIGHT_ICONS: Record<string, string> = {
  '☀️': '🌙',
  '🌤️': '🌙',
  '⛅': '☁️',
}

export function getNightIcon(icon: string): string {
  return NIGHT_ICONS[icon] ?? icon
}

/**
 * 강수성 날씨(비/눈/뇌우)인지 판별.
 * WMO 코드 51 이상이 모두 강수 계열이다.
 */
export function isRainy(code: number): boolean {
  return code >= 51
}
