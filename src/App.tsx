import { useState } from 'react'
import { HeartPulse } from 'lucide-react'
import type { AppScreen, AppState } from './types/medical'
import { initialState, loadState, resetState, saveState } from './utils/storage'

const steps: { id: AppScreen; label: string }[] = [
  { id: 'crew-language', label: 'Crew' },
  { id: 'patient-language', label: 'Patient:in' },
  { id: 'intake', label: 'Erfassung' },
]

function App() {
  const [state, setState] = useState<AppState>(loadState)
  const [storageError, setStorageError] = useState('')

  function updateState(next: AppState) {
    const result = saveState(next)
    setState(next)
    setStorageError(result.ok
      ? ''
      : result.reason === 'quota'
        ? 'Gerätespeicher voll: Änderungen sind nur bis zum Schließen der App verfügbar.'
        : 'Lokales Speichern nicht verfügbar: Änderungen sind nur bis zum Schließen der App verfügbar.')
  }

  function clearData() {
    // Ein eigener Bestätigungsdialog folgt in Phase 4; bis dahin kein stiller Reset.
    if (!window.confirm('Alle lokal gespeicherten Angaben und Vitalwerte wirklich löschen?')) return
    const result = resetState()
    if (result.ok) {
      setState(initialState())
      setStorageError('')
    } else {
      setStorageError('Löschen ist nicht möglich. Bitte den lokalen Gerätespeicher prüfen.')
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-8 bg-white px-5 py-8 shadow-sm sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:rounded-2xl">
      <header className="flex items-center gap-3">
        <span className="rounded-xl bg-red-700 p-3 text-white" aria-hidden="true"><HeartPulse size={28} /></span>
        <div>
          <h1 className="text-xl font-bold tracking-tight">CabinMed Assist</h1>
          <p className="text-sm text-slate-600">Kommunikationshilfe an Bord</p>
        </div>
      </header>

      <nav aria-label="Projekt-Navigation" className="flex gap-2">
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
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-red-700">Phase 1 · Grundgerüst</p>
        <h2 id="section-title" className="text-lg font-semibold">
          {state.screen === 'crew-language' ? 'Crew-Sprache' : state.screen === 'patient-language' ? 'Patientensprache' : 'Erfassung'}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Die Navigation und lokale Datenspeicherung sind vorbereitet. Sprachauswahl und medizinische Eingaben folgen in den nächsten Phasen.
        </p>
      </section>

      {storageError && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{storageError}</p>}

      <footer className="mt-auto space-y-3 text-xs leading-5 text-slate-600">
        <p>Nur Kommunikations- und Dokumentationshilfe – kein Ersatz für ärztliche Diagnose oder Notfallverfahren.</p>
        <button type="button" onClick={clearData} className="min-h-11 rounded-lg px-2 text-sm font-medium text-red-700 underline underline-offset-2">
          Lokale Daten löschen
        </button>
      </footer>
    </main>
  )
}

export default App
