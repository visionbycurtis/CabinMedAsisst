import { FlagIcon } from './FlagIcons'
import { getTranslation, LANGUAGE_CHOICES } from '../data/translations'
import type { CrewLang, PatientLang } from '../types/medical'

interface Props {
  crewLang: CrewLang
  onBack: () => void
  onSelect: (language: PatientLang) => void
}

export function ScreenPatientLang({ crewLang, onBack, onSelect }: Props) {
  const t = getTranslation(crewLang)

  return (
    <section aria-labelledby="patient-title" className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="min-h-12 rounded-lg px-2 font-medium text-red-700 underline underline-offset-2">
          ← {t.ui.back}
        </button>
        <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium">
          {t.ui.crewStep}: {t.crewLanguage.options[crewLang]}
        </span>
      </div>
      <div>
        <h2 id="patient-title" className="text-2xl font-bold">{t.patientLanguage.title}</h2>
        <p className="mt-2 text-slate-600">{t.patientLanguage.prompt}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {LANGUAGE_CHOICES.map(({ code, available }) => (
          <button
            key={code}
            type="button"
            disabled={!available}
            onClick={() => {
              if (available) onSelect(code)
            }}
            className="flex min-h-20 min-w-0 flex-col items-start gap-2 rounded-xl border-2 border-slate-200 px-3 py-3 text-left sm:min-h-16 sm:flex-row sm:items-center enabled:hover:border-red-700 enabled:focus-visible:outline-2 enabled:focus-visible:outline-offset-2 enabled:focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60"
          >
            <FlagIcon code={code} aria-hidden="true" width={42} height={28} />
            <span className="min-w-0 flex-1 font-semibold">
              {t.patientLanguage.options[code]}{code === 'ja' && ' / Japanese'}
              {!available && <span className="block text-xs font-normal">{t.ui.availableSoon}</span>}
            </span>
            <span className="text-xs font-semibold uppercase text-slate-600 sm:ml-auto">{code}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
