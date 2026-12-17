import { getTranslation } from '../data/translations'
import { QUICK_CHECK_IDS, type QuickCheckAnswer, type QuickCheckEntry, type QuickCheckId } from '../types/medical'

interface Props {
  language: string
  entries: QuickCheckEntry[]
  onChange: (entries: QuickCheckEntry[]) => void
}

const ANSWER_STYLES: Record<QuickCheckAnswer, { selected: string; idle: string }> = {
  yes: { selected: 'bg-green-600 text-white', idle: 'bg-green-50 text-green-900 border-green-300' },
  no: { selected: 'bg-red-700 text-white', idle: 'bg-red-50 text-red-900 border-red-300' },
  unclear: { selected: 'bg-amber-500 text-white', idle: 'bg-amber-50 text-amber-900 border-amber-300' },
}

export function ScreenQuickCheck({ language, entries, onChange }: Props) {
  const t = getTranslation(language)

  function answer(id: QuickCheckId, value: QuickCheckAnswer) {
    const timestamp = new Date().toISOString()
    const existing = entries.find((entry) => entry.id === id)
    const next = existing
      ? entries.map((entry) => (entry.id === id ? { ...entry, answer: value, timestamp } : entry))
      : [...entries, { id, answer: value, timestamp }]
    onChange(next)
  }

  const label = (value: QuickCheckAnswer) =>
    value === 'yes' ? t.quickCheck.yes : value === 'no' ? t.quickCheck.no : t.quickCheck.unclear

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-600">{t.quickCheck.prompt}</p>
      {QUICK_CHECK_IDS.map((id) => {
        const current = entries.find((entry) => entry.id === id)?.answer
        return (
          <section key={id} className="rounded-xl border border-slate-200 p-4">
            <h3 className="text-lg font-semibold">{t.quickCheck.questions[id]}</h3>
            <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label={t.quickCheck.questions[id]}>
              {(['yes', 'no', 'unclear'] as const).map((value) => {
                const selected = current === value
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => answer(id, value)}
                    className={`min-h-16 rounded-xl border-2 px-2 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${selected ? ANSWER_STYLES[value].selected : ANSWER_STYLES[value].idle}`}
                  >
                    {label(value)}
                  </button>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
