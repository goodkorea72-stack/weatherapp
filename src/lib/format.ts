// 날씨 데이터 표시용 포맷 유틸

/** "23.6" → "24°" */
export function formatTemp(value: number): string {
  return `${Math.round(value)}°`
}

/** "2026-08-17T06:30" → "06:30" */
export function formatTime(iso: string): string {
  return iso.slice(11, 16)
}

/** "2026-08-17T06:00" → "6시" */
export function formatHourLabel(iso: string): string {
  return `${Number(iso.slice(11, 13))}시`
}

/** "2026-08-17" → "오늘" / "월" ... */
export function formatDayLabel(iso: string, index: number): string {
  if (index === 0) return '오늘'
  return new Intl.DateTimeFormat('ko-KR', { weekday: 'short' }).format(new Date(`${iso}T00:00:00`))
}

/** "2026-08-17" → "8월 17일 (월)" */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(`${iso}T00:00:00`))
}
