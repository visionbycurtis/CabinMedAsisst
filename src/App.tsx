import { useState } from 'react'
import { HeartPulse } from 'lucide-react'
import { ScreenCrewLang } from './components/ScreenCrewLang'
import { ScreenPatientLang } from './components/ScreenPatientLang'
import { ScreenSkmel } from './components/ScreenSkmel'
import { ScreenVitals, emptyVitalDraft, type VitalDraft } from './components/ScreenVitals'
import { getTranslation } from './data/translations'
import type { AppState } from './types/medical'
import { initialState, loadState, resetState, saveState } from './utils/storage'

type IntakeTab = 'skmel' | 'vitals'

function App() {
  const [state, setState] = useState<AppState>(loadState)
  const [tab, setTab] = useState<IntakeTab>('skmel')
  const [vitalDraft, setVitalDraft] = useState<VitalDraft>(emptyVitalDraft)
  const [storageError, setStorageError] = useState('')

  // Ungültige Kombinationen aus älteren gespeicherten Zuständen nicht anzeigen.
  const screen = !state.crewLang
    ? 'crew-language'
    : state.screen === 'intake' && !state.patientLang
      ? 'patient-language'
      : state.screen
  const t = getTranslation(screen === 'intake' ? state.patientLang : state.crewLang ?? 'de')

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
    // Ein eigener Bestätigungsdialog folgt in Phase 4.
    if (!window.confirm(t.reset.message)) return
    const result = resetState()
    if (result.ok) {
      setState(initialState())
      setVitalDraft(emptyVitalDraft())
      setTab('skmel')
      setStorageError('')
    } else {
      setStorageError(t.ui.resetFailed)
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-7 bg-white px-5 py-8 shadow-sm sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:rounded-2xl">
      <header className="flex items-center gap-3">
        <span className="rounded-xl bg-red-700 p-3 text-white" aria-hidden="true"><HeartPulse size={28} /></span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">CabinMed Assist</h1>
          <p className="text-sm text-slate-600">{t.ui.appSubtitle}</p>
        </div>
      </header>

      {screen === 'crew-language' && (
        <ScreenCrewLang onSelect={(crewLang) => updateState({ ...state, crewLang, screen: 'patient-language' })} />
      )}
      {screen === 'patient-language' && state.crewLang && (
        <ScreenPatientLang
          crewLang={state.crewLang}
          onBack={() => updateState({ ...state, screen: 'crew-language' })}
          onSelect={(patientLang) => updateState({ ...state, patientLang, screen: 'intake' })}
        />
      )}
      {screen === 'intake' && state.patientLang && (
        <section aria-labelledby="intake-title" className="space-y-5">
          <button
            type="button"
            onClick={() => updateState({ ...state, screen: 'patient-language' })}
            className="min-h-12 rounded-lg px-2 font-medium text-red-700 underline underline-offset-2"
          >
            ← {t.ui.back}
          </button>
          <h2 id="intake-title" className="text-2xl font-bold">{t.intake.title}</h2>
          <div role="tablist" aria-label={t.intake.title} className="grid grid-cols-2 gap-2">
            {(['skmel', 'vitals'] as const).map((current) => (
              <button
                key={current}
                type="button"
                role="tab"
                id={`tab-${current}`}
                aria-controls={`panel-${current}`}
                aria-selected={tab === current}
                onClick={() => setTab(current)}
                className={`min-h-14 rounded-lg px-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${tab === current ? 'bg-red-700 text-white' : 'bg-slate-100 text-slate-800'}`}
              >
                {current === 'skmel' ? t.intake.skmelTab : t.intake.vitalsTab}
              </button>
            ))}
          </div>
          <div id="panel-skmel" role="tabpanel" aria-labelledby="tab-skmel" hidden={tab !== 'skmel'}>
            <ScreenSkmel
              language={state.patientLang}
              selections={state.skmelSelections}
              onChange={(skmelSelections) => updateState({ ...state, skmelSelections })}
            />
          </div>
          <div id="panel-vitals" role="tabpanel" aria-labelledby="tab-vitals" hidden={tab !== 'vitals'}>
            <ScreenVitals
              language={state.patientLang}
              draft={vitalDraft}
              setDraft={setVitalDraft}
              history={state.vitalHistory}
              onAdd={(entry) => updateState({ ...state, vitalHistory: [...state.vitalHistory, entry] })}
              onDelete={(id) => updateState({ ...state, vitalHistory: state.vitalHistory.filter((entry) => entry.id !== id) })}
            />
          </div>
        </section>
      )}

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
