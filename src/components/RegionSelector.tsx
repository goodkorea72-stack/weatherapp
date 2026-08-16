import type { City } from '../types/weather'

interface RegionSelectorProps {
  cities: City[] // 현재 표시 순서
  selected: City
  onSelect: (city: City) => void
  onReorder: (ordered: City[]) => void
}

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length || from === to) return list
  const copy = [...list]
  const [item] = copy.splice(from, 1)
  copy.splice(to, 0, item)
  return copy
}

export function RegionSelector({ cities, selected, onSelect, onReorder }: RegionSelectorProps) {
  return (
    <section className="rounded-3xl bg-white p-3 shadow-sm dark:bg-slate-800">
      <h3 className="px-2 pt-1 text-xs font-semibold text-slate-400 dark:text-slate-500">
        지역 선택 · 버튼 순서 편집 (▲▼)
      </h3>
      <ul className="mt-2 flex flex-col gap-2">
        {cities.map((city, index) => {
          const active = city.name === selected.name
          const isFirst = index === 0
          const isLast = index === cities.length - 1
          return (
            <li key={city.name} className="flex items-stretch gap-2">
              {/* 순서 조절 버튼 */}
              <div className="flex w-8 flex-col">
                <button
                  type="button"
                  aria-label={`${city.name}을 위로 이동`}
                  title="위로 이동"
                  disabled={isFirst}
                  onClick={() => onReorder(move(cities, index, index - 1))}
                  className="flex h-1/2 items-center justify-center rounded-t-xl bg-slate-100 text-sm text-slate-500 transition-colors hover:bg-slate-200 disabled:opacity-25 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                >
                  ▲
                </button>
                <button
                  type="button"
                  aria-label={`${city.name}을 아래로 이동`}
                  title="아래로 이동"
                  disabled={isLast}
                  onClick={() => onReorder(move(cities, index, index + 1))}
                  className="flex h-1/2 items-center justify-center rounded-b-xl bg-slate-100 text-sm text-slate-500 transition-colors hover:bg-slate-200 disabled:opacity-25 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                >
                  ▼
                </button>
              </div>

              {/* 지역 선택 버튼 */}
              <button
                type="button"
                onClick={() => onSelect(city)}
                aria-pressed={active}
                className={`flex-1 rounded-2xl px-4 py-3 text-left text-base font-bold transition-colors ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-700 hover:bg-sky-50 dark:bg-slate-700/60 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {city.name}
                {active && <span className="ml-2 text-xs font-normal opacity-80">✓ 표시 중</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
