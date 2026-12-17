import { useEffect, useState } from 'react'
import { ClipboardList, HeartPulse, Languages, Moon, Sun } from 'lucide-react'
import { ConfirmDialog } from './components/ConfirmDialog'
import { CrewModal } from './components/CrewModal'
import { ScreenCrewLang } from './components/ScreenCrewLang'
import { ScreenPatientLang } from './components/ScreenPatientLang'
import { ScreenPain } from './components/ScreenPain'
import { ScreenQuickCheck } from './components/ScreenQuickCheck'
import { ScreenSkmel } from './components/ScreenSkmel'
import { ScreenVitals, emptyVitalDraft, type VitalDraft } from './components/ScreenVitals'
import { getTranslation, translations } from './data/translations'
import type { AppState, CrewLang, PatientLang } from './types/medical'
import { initialState, loadState, resetState, saveState } from './utils/storage'

type IntakeTab = 'skmel' | 'vitals' | 'pain' | 'quick'

function App() {
  const [state, setState] = useState<AppState>(loadState)
  const [tab, setTab] = useState<IntakeTab>('skmel')
  const [vitalDraft, setVitalDraft] = useState<VitalDraft>(emptyVitalDraft)
  const [storageError, setStorageError] = useState('')
  const [crewModalOpen, setCrewModalOpen] = useState(false)
  const [previewCrew, setPreviewCrew] = useState(false)
  const [confirmation, setConfirmation] = useState<{ kind: 'reset' } | { kind: 'delete'; id: string } | null>(null)

  // Ungültige Kombinationen aus älteren gespeicherten Zuständen nicht anzeigen.
  const screen = !state.crewLang
    ? 'crew-language'
    : state.screen === 'intake' && !state.patientLang
      ? 'patient-language'
      : state.screen
  const displayLang: PatientLang | CrewLang = screen === 'intake' && !previewCrew
    ? state.patientLang ?? 'de'
    : state.crewLang ?? 'de'
  const t = getTranslation(displayLang)
  const crewT = translations[state.crewLang ?? 'de']
  const headerT = screen === 'intake' && tab === 'vitals' ? crewT : t
  const intakeT = headerT
  const dialogT = crewModalOpen || (screen === 'intake' && tab === 'vitals') ? crewT : t
  const handoverCount =
    state.skmelSelections.reduce((sum, item) => sum + item.optionIds.length, 0) +
    state.vitalHistory.length +
    (state.pain.level !== null ? 1 : 0) +
    state.pain.regions.length +
    state.quickCheck.length +
    Object.values(state.flightInfo).filter((value) => value.trim()).length

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
    document.documentElement.lang = screen === 'intake' && tab === 'vitals'
      ? state.crewLang ?? displayLang
      : displayLang
  }, [state.theme, displayLang, screen, tab, state.crewLang])

  function updateState(next: AppState) {
    const result = saveState(next)
    setState(next)
    const errorT = crewModalOpen || (screen === 'intake' && tab === 'vitals') ? crewT : t
    setStorageError(result.ok
      ? ''
      : result.reason === 'quota'
        ? errorT.ui.storageFull
        : errorT.ui.storageUnavailable)
  }

  function confirmAction() {
    if (confirmation?.kind === 'reset') {
      const result = resetState()
      if (result.ok) {
        setState(initialState())
        setVitalDraft(emptyVitalDraft())
        setTab('skmel')
        setPreviewCrew(false)
        setCrewModalOpen(false)
        setStorageError('')
      } else {
        setCrewModalOpen(false)
        setStorageError(dialogT.ui.resetFailed)
      }
    } else if (confirmation?.kind === 'delete') {
      updateState({
        ...state,
        vitalHistory: state.vitalHistory.filter((entry) => entry.id !== confirmation.id),
      })
    }
    setConfirmation(null)
  }

  return (
    <>
    <main
      style={{
        paddingTop: 'max(2rem, env(safe-area-inset-top))',
        paddingBottom: 'max(7rem, env(safe-area-inset-bottom))',
      }}
      className="flex min-h-screen min-h-dvh w-full flex-col gap-7 bg-white px-4 sm:px-6 lg:px-10"
    >
      <header className="flex w-full flex-wrap items-center gap-3">
        <span className="rounded-xl bg-red-700 p-3 text-white" aria-hidden="true"><HeartPulse size={28} /></span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">CabinMed Assist</h1>
          <p className="text-sm text-slate-600">{headerT.ui.appSubtitle}</p>
        </div>
        <div className="ml-auto flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {screen === 'intake' && state.patientLang && (
            <button
              type="button"
              onClick={() => setPreviewCrew((current) => !current)}
              aria-pressed={previewCrew}
              className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-medium"
            >
              {previewCrew ? headerT.header.showPatientLang : headerT.header.showCrewLang}
            </button>
          )}
          <button
            type="button"
            onClick={() => setCrewModalOpen(true)}
            aria-label={crewT.header.crewViewAria}
            className="flex min-h-11 items-center gap-2 rounded-lg bg-red-700 px-3 text-sm font-semibold text-white"
          >
            <Languages size={18} aria-hidden="true" />
            {crewT.header.crewView}
          </button>
          <button
            type="button"
            onClick={() => updateState({ ...state, theme: state.theme === 'dark' ? 'light' : 'dark' })}
            aria-label={state.theme === 'dark' ? headerT.darkMode.toggleDark : headerT.darkMode.toggleLight}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-300"
          >
            {state.theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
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
      {screen === 'intake' && state.patientLang && state.crewLang && (
        <section aria-labelledby="intake-title" className="w-full space-y-5">
          <button
            type="button"
            onClick={() => updateState({ ...state, screen: 'patient-language' })}
            className="min-h-12 rounded-lg px-2 font-medium text-red-700 underline underline-offset-2"
          >
            ← {intakeT.ui.back}
          </button>
          <h2 id="intake-title" className="text-2xl font-bold">{intakeT.intake.title}</h2>
          <div role="tablist" aria-label={intakeT.intake.title} className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
            {(['skmel', 'vitals', 'pain', 'quick'] as const).map((current) => (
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
                {current === 'skmel' ? t.intake.skmelTab : current === 'vitals' ? crewT.intake.vitalsTab : current === 'pain' ? t.intake.painTab : t.intake.quickTab}
              </button>
            ))}
          </div>
          <div id="panel-skmel" role="tabpanel" aria-labelledby="tab-skmel" hidden={tab !== 'skmel'}>
            <ScreenSkmel
              language={displayLang}
              selections={state.skmelSelections}
              onChange={(skmelSelections) => updateState({ ...state, skmelSelections })}
            />
          </div>
          <div id="panel-vitals" role="tabpanel" aria-labelledby="tab-vitals" hidden={tab !== 'vitals'}>
            <ScreenVitals
              crewLang={state.crewLang}
              draft={vitalDraft}
              setDraft={setVitalDraft}
              history={state.vitalHistory}
              onAdd={(entry) => updateState({ ...state, vitalHistory: [...state.vitalHistory, entry] })}
              onDelete={(id) => setConfirmation({ kind: 'delete', id })}
            />
          </div>
          <div id="panel-pain" role="tabpanel" aria-labelledby="tab-pain" hidden={tab !== 'pain'}>
            <ScreenPain language={displayLang} pain={state.pain} onChange={(pain) => updateState({ ...state, pain })} />
          </div>
          <div id="panel-quick" role="tabpanel" aria-labelledby="tab-quick" hidden={tab !== 'quick'}>
            <ScreenQuickCheck language={displayLang} entries={state.quickCheck} onChange={(quickCheck) => updateState({ ...state, quickCheck })} />
          </div>
        </section>
      )}

      {storageError && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{storageError}</p>}

      <footer className="mt-auto space-y-3 text-xs leading-5 text-slate-600">
        <p>{headerT.ui.disclaimer}</p>
        <button type="button" onClick={() => setConfirmation({ kind: 'reset' })} className="min-h-11 rounded-lg px-2 text-sm font-medium text-red-700 underline underline-offset-2">
          {headerT.reset.button}
        </button>
      </footer>
    </main>
    <button
        type="button"
        onClick={() => setCrewModalOpen(true)}
        aria-label={`${crewT.header.showCrewLang}: ${handoverCount}`}
        className="fixed bottom-6 right-6 z-10 flex min-h-16 min-w-16 items-center justify-center gap-1 rounded-full bg-red-700 px-4 font-bold text-white shadow-xl hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <ClipboardList size={23} aria-hidden="true" />
        <span aria-hidden="true">{handoverCount}</span>
    </button>
    {crewModalOpen && (
      <CrewModal
        state={state}
        language={state.crewLang ?? 'de'}
        storageError={storageError}
        onChangeFlight={(flightInfo) => updateState({ ...state, flightInfo })}
        onClose={() => setCrewModalOpen(false)}
        onSaveEntry={(entry) => updateState({
          ...state,
          vitalHistory: state.vitalHistory.some((item) => item.id === entry.id)
            ? state.vitalHistory.map((item) => item.id === entry.id ? entry : item)
            : [...state.vitalHistory, entry],
        })}
        onRequestDelete={(id) => setConfirmation({ kind: 'delete', id })}
        onRequestReset={() => setConfirmation({ kind: 'reset' })}
      />
    )}
    {confirmation && (
      <ConfirmDialog
        title={confirmation.kind === 'reset' ? dialogT.reset.title : dialogT.vitals.deleteMeasurement}
        message={confirmation.kind === 'reset' ? dialogT.reset.message : dialogT.vitals.deleteConfirm}
        confirmLabel={confirmation.kind === 'reset' ? dialogT.reset.confirm : dialogT.crewModal.delete}
        cancelLabel={dialogT.reset.cancel}
        onCancel={() => setConfirmation(null)}
        onConfirm={confirmAction}
      />
    )}
    </>
  )
}

export default App
