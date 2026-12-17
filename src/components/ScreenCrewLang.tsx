import { FlagIcon } from './FlagIcons'
import { getTranslation } from '../data/translations'
import type { CrewLang } from '../types/medical'

interface Props {
  onSelect: (language: CrewLang) => void
}

export function ScreenCrewLang({ onSelect }: Props) {
  const t = getTranslation('de')

  return (
    <section aria-labelledby="crew-title" className="space-y-5">
      <div>
        <h2 id="crew-title" className="text-2xl font-bold">{t.crewLanguage.title}</h2>
        <p className="mt-2 text-slate-600">{t.crewLanguage.prompt}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
        {(['de', 'en'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => onSelect(code)}
            className="flex min-h-20 items-center gap-4 rounded-xl border-2 border-slate-200 px-4 text-left text-lg font-semibold hover:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <FlagIcon code={code} aria-hidden="true" width={42} height={28} />
            <span>{t.crewLanguage.options[code]}</span>
            <span className="ml-auto text-sm uppercase text-slate-500">{code}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
