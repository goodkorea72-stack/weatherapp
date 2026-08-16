import { CITIES } from '../data/cities'
import type { City } from '../types/weather'

interface RegionSelectorProps {
  selected: City
  onSelect: (city: City) => void
}

export function RegionSelector({ selected, onSelect }: RegionSelectorProps) {
  return (
    <nav aria-label="지역 선택" className="flex flex-wrap justify-center gap-2">
      {CITIES.map((city) => {
        const active = city.name === selected.name
        return (
          <button
            key={city.name}
            type="button"
            onClick={() => onSelect(city)}
            aria-pressed={active}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-600 shadow-sm hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {city.name}
          </button>
        )
      })}
    </nav>
  )
}
