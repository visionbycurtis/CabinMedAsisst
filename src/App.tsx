import { useState } from 'react'
import { HeartPulse } from 'lucide-react'
import { FlagIcon } from './components/FlagIcons'
import { getTranslation, LANGUAGE_CHOICES } from './data/translations'
import type { AppScreen, AppState, CrewLang } from './types/medical'
import { initialState, loadState, resetState, saveState } from './utils/storage'

function App() {
  const [state, setState] = useState<AppState>(loadState)
  const [storageError, setStorageError] = useState('')
  const t = getTranslation(state.crewLang ?? 'de')
  const steps: { id: AppScreen; label: string }[] = [
    { id: 'crew-language', label: t.ui.crewStep },
    { id: 'patient-language', label: t.ui.patientStep },
    { id: 'intake', label: t.ui.intakeStep },
  ]

  function updateState(next: AppState) {
    const result = saveState(next)
    setState(next)
    setStorageError(result.ok
      ? ''
      : result.reason === 'quota'
        ? t.ui.storageFull
        : t.ui.storageUnavailable)
  }

  function clearData() {
    // Ein eigener Bestätigungsdialog folgt in Phase 4; bis dahin kein stiller Reset.
    if (!window.confirm(t.reset.message)) return
    const result = resetState()
    if (result.ok) {
      setState(initialState())
      setStorageError('')
    } else {
      setStorageError(t.ui.resetFailed)
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-8 bg-white px-5 py-8 shadow-sm sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:rounded-2xl">
      <header className="flex items-center gap-3">
        <span className="rounded-xl bg-red-700 p-3 text-white" aria-hidden="true"><HeartPulse size={28} /></span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">CabinMed Assist</h1>
          <p className="text-sm text-slate-600">{t.ui.appSubtitle}</p>
        </div>
      </header>

      <nav aria-label={t.ui.navigation} className="flex gap-2">
        {steps.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-current={state.screen === id ? 'step' : undefined}
            onClick={() => updateState({ ...state, screen: id })}
            className={`flex-1 rounded-lg px-2 py-3 text-sm font-medium ${state.screen === id ? 'bg-red-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <section className="rounded-xl border border-slate-200 p-5" aria-labelledby="section-title">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-red-700">{t.ui.phaseLabel}</p>
        <h2 id="section-title" className="text-lg font-semibold">
          {state.screen === 'crew-language'
            ? t.crewLanguage.title
            : state.screen === 'patient-language'
              ? t.patientLanguage.title
              : t.intake.title}
        </h2>
        {state.screen === 'crew-language' && (
          <>
            <p className="mt-2 text-sm text-slate-600">{t.crewLanguage.prompt}</p>
            <div className="mt-4 grid gap-2">
              {(['de', 'en'] as const).map((code: CrewLang) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => updateState({ ...state, crewLang: code, screen: 'patient-language' })}
                  className="flex min-h-14 items-center gap-3 rounded-lg border border-slate-200 px-3 text-left hover:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  <FlagIcon code={code} aria-hidden="true" />
                  <span className="font-medium">{t.crewLanguage.options[code]}</span>
                  <span className="ml-auto text-xs font-semibold uppercase text-slate-500">{code}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {state.screen === 'patient-language' && (
          <>
            <p className="mt-2 text-sm text-slate-600">{t.patientLanguage.prompt}</p>
            <div className="mt-4 grid gap-2">
              {LANGUAGE_CHOICES.map(({ code, available }) => (
                <button
                  key={code}
                  type="button"
                  disabled={!available}
                  onClick={() => {
                    if (available) updateState({ ...state, patientLang: code, screen: 'intake' })
                  }}
                  className="flex min-h-14 items-center gap-3 rounded-lg border border-slate-200 px-3 text-left enabled:hover:border-red-700 enabled:focus-visible:outline-2 enabled:focus-visible:outline-offset-2 enabled:focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FlagIcon code={code} aria-hidden="true" />
                  <span className="font-medium">{t.patientLanguage.options[code]}</span>
                  <span className="ml-auto text-xs font-semibold uppercase text-slate-500">{code}</span>
                  {!available && <span className="text-xs text-slate-600">{t.ui.availableSoon}</span>}
                </button>
              ))}
            </div>
          </>
        )}
        {state.screen === 'intake' && (
          <p className="mt-3 text-sm leading-6 text-slate-600">{t.ui.placeholder}</p>
        )}
      </section>

      {storageError && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{storageError}</p>}

      <footer className="mt-auto space-y-3 text-xs leading-5 text-slate-600">
        <p>{t.ui.disclaimer}</p>
        <button type="button" onClick={clearData} className="min-h-11 rounded-lg px-2 text-sm font-medium text-red-700 underline underline-offset-2">
          {t.reset.button}
        </button>
      </footer>
    </main>
  )
}

export default App
