import { CITIES } from '../data/cities'
import type { City } from '../types/weather'

interface CitySelectorProps {
  selected: City
  onSelect: (city: City) => void
}

export function CitySelector({ selected, onSelect }: CitySelectorProps) {
  return (
    <nav aria-label="도시 선택" className="flex gap-2 overflow-x-auto pb-2">
      {CITIES.map((city) => {
        const active = city.name === selected.name
        return (
          <button
            key={city.name}
            type="button"
            onClick={() => onSelect(city)}
            aria-pressed={active}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {city.name}
          </button>
        )
      })}
    </nav>
  )
}
