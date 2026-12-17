import { getSkmelOptionLabel, getTranslation, SKMEL_OPTION_IDS } from '../data/translations'
import type { CrewLang, PatientLang, SkmelCategory, SkmelSelection } from '../types/medical'

interface Props {
  language: PatientLang | CrewLang
  selections: SkmelSelection[]
  onChange: (selections: SkmelSelection[]) => void
}

const categories: SkmelCategory[] = ['s', 'k', 'a', 'm', 'e', 'l']
const mealTimes = ['under2h', 'twoToSixHours', 'overSixHours', 'noMealToday']

export function ScreenSkmel({ language, selections, onChange }: Props) {
  const t = getTranslation(language)

  function toggle(category: SkmelCategory, optionId: string) {
    const previous = selections.find((item) => item.category === category)?.optionIds ?? []
    let next: string[]

    if (previous.includes(optionId)) {
      next = previous.filter((id) => id !== optionId)
    } else {
      next = previous.filter((id) =>
        // "Nicht bekannt" und Zeitangaben für die letzte Mahlzeit schließen sich aus.
        !(optionId === 'unsure' || id === 'unsure') &&
        !(category === 'l' && mealTimes.includes(optionId) && mealTimes.includes(id)),
      ).concat(optionId)
    }

    onChange([
      ...selections.filter((item) => item.category !== category),
      ...(next.length > 0 ? [{ category, optionIds: next }] : []),
    ])
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">{t.intake.selectMultiple}</p>
      {categories.map((category) => (
        <section key={category} aria-labelledby={`category-${category}`} className="rounded-xl border border-slate-200 p-4">
          <h3 id={`category-${category}`} className="text-lg font-bold">{t.skmel[category].label}</h3>
          <p className="mt-1 text-sm text-slate-700">{t.skmel[category].question}</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SKMEL_OPTION_IDS[category].map((id) => {
              const selected = selections.some((item) => item.category === category && item.optionIds.includes(id))
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggle(category, id)}
                  className={`min-h-14 rounded-lg border-2 px-4 py-3 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${selected ? 'border-red-700 bg-red-50 text-red-950' : 'border-slate-200 bg-white text-slate-900 hover:border-red-500'}`}
                >
                  <span aria-hidden="true" className="mr-3 font-bold">{selected ? '✓' : '○'}</span>
                  {getSkmelOptionLabel(language, category, id)}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
