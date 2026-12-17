import { useState } from 'react'
import { ClipboardList, HeartPulse } from 'lucide-react'
import { ConfirmDialog } from './components/ConfirmDialog'
import { CrewModal } from './components/CrewModal'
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
  const [crewModalOpen, setCrewModalOpen] = useState(false)
  const [confirmation, setConfirmation] = useState<{ kind: 'reset' } | { kind: 'delete'; id: string } | null>(null)

  // Ungültige Kombinationen aus älteren gespeicherten Zuständen nicht anzeigen.
  const screen = !state.crewLang
    ? 'crew-language'
    : state.screen === 'intake' && !state.patientLang
      ? 'patient-language'
      : state.screen
  const t = getTranslation(screen === 'intake' ? state.patientLang : state.crewLang ?? 'de')
  const crewT = getTranslation(state.crewLang ?? 'de')
  const dialogT = crewModalOpen ? crewT : t
  const handoverCount = state.skmelSelections.reduce((sum, item) => sum + item.optionIds.length, 0) + state.vitalHistory.length

  function updateState(next: AppState) {
    const result = saveState(next)
    setState(next)
    const errorT = crewModalOpen ? crewT : t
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
        paddingBottom: screen === 'intake'
          ? 'max(7rem, env(safe-area-inset-bottom))'
          : 'max(2rem, env(safe-area-inset-bottom))',
      }}
      className="mx-auto flex min-h-dvh max-w-md flex-col gap-7 bg-white px-5 py-8 shadow-sm sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:rounded-2xl"
    >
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
              onDelete={(id) => setConfirmation({ kind: 'delete', id })}
            />
          </div>
        </section>
      )}

      {storageError && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{storageError}</p>}

      <footer className="mt-auto space-y-3 text-xs leading-5 text-slate-600">
        <p>{t.ui.disclaimer}</p>
        <button type="button" onClick={() => setConfirmation({ kind: 'reset' })} className="min-h-11 rounded-lg px-2 text-sm font-medium text-red-700 underline underline-offset-2">
          {t.reset.button}
        </button>
      </footer>
    </main>
    {screen === 'intake' && (
      <button
        type="button"
        onClick={() => setCrewModalOpen(true)}
        aria-label={`${crewT.crewModal.open}: ${handoverCount}`}
        style={{ right: 'max(1rem, calc((100vw - 28rem) / 2 + 1rem))', bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        className="fixed z-10 flex min-h-16 min-w-16 items-center justify-center gap-1 rounded-full bg-red-700 px-4 font-bold text-white shadow-xl hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <ClipboardList size={23} aria-hidden="true" />
        <span aria-hidden="true">{handoverCount}</span>
      </button>
    )}
    {crewModalOpen && state.crewLang && (
      <CrewModal
        state={state}
        language={state.crewLang}
        storageError={storageError}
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
