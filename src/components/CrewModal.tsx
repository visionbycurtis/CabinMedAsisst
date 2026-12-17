import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AlertTriangle } from 'lucide-react'
import { getTranslation } from '../data/translations'
import type { AppState, CrewLang, FlightInfo, VitalEntry } from '../types/medical'
import { createHandoverRows, createHandoverSummaryRows, createHandoverText, createVitalRows, downloadHandoverImage, renderHandoverPng, shareHandoverImage } from '../utils/exportHandover'
import { getVitalWarnings, worstSeverity } from '../utils/vitalWarnings'
import { draftFromEntry, emptyVitalDraft, entryFromDraft, type VitalDraft } from './ScreenVitals'

interface Props {
  state: AppState
  language: CrewLang
  storageError: string
  onChangeFlight: (info: FlightInfo) => void
  onClose: () => void
  onSaveEntry: (entry: VitalEntry) => void
  onRequestDelete: (id: string) => void
  onRequestReset: () => void
}

export function CrewModal({ state, language, storageError, onChangeFlight, onClose, onSaveEntry, onRequestDelete, onRequestReset }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const t = getTranslation(language)
  const [editing, setEditing] = useState<VitalEntry | 'new' | null>(null)
  const [draft, setDraft] = useState<VitalDraft>(emptyVitalDraft)
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState('')
  const [manualCopy, setManualCopy] = useState(false)
  const rows = createHandoverRows(state, language)
  const summaryRows = createHandoverSummaryRows(state, language)
  const history = [...state.vitalHistory].sort((a, b) => b.timestamp.localeCompare(a.timestamp))

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  function startEdit(entry: VitalEntry | 'new') {
    setEditing(entry)
    setDraft(entry === 'new' ? emptyVitalDraft() : draftFromEntry(entry))
    setFormError('')
  }

  function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = entryFromDraft(draft, editing === 'new' ? undefined : editing ?? undefined)
    if (result.error) {
      setFormError(t.vitals[result.error])
      return
    }
    onSaveEntry(result.entry)
    setEditing(null)
    setFormError('')
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(createHandoverText(state, language))
      setStatus(t.export.copied)
      setManualCopy(false)
    } catch {
      setStatus(t.export.copyFailed)
      setManualCopy(true)
    }
  }

  function saveImage() {
    try {
      downloadHandoverImage(renderHandoverPng(state, language))
      setStatus(t.export.savePng)
    } catch {
      setStatus(t.export.exportFailed)
    }
  }

  async function shareImage() {
    try {
      const result = await shareHandoverImage(state, language)
      setStatus(result === 'downloaded' ? t.export.shareUnavailable : result === 'cancelled' ? t.export.shareCancelled : t.export.share)
    } catch {
      setStatus(t.export.exportFailed)
    }
  }

  const inputClass = 'min-h-11 w-full rounded-lg border border-slate-400 px-3 text-slate-900'

  function entryForm() {
    return (
      <form onSubmit={saveEntry} noValidate className="mt-3 space-y-3 rounded-xl border-2 border-red-200 p-3">
        <h4 className="font-bold">{editing === 'new' ? t.crewModal.add : t.crewModal.editMeasurement}</h4>
        <div className="grid grid-cols-2 gap-3">
          {([
            ['sys', t.vitals.systolic, 60, 260, '1'],
            ['dia', t.vitals.diastolic, 30, 160, '1'],
            ['hr', t.vitals.hr, 30, 220, '1'],
            ['bz', t.vitals.bz, draft.bzUnit === 'mg/dL' ? 20 : 1, draft.bzUnit === 'mg/dL' ? 600 : 33.3, draft.bzUnit === 'mg/dL' ? '1' : '0.1'],
            ['spo2', t.vitals.spo2, 50, 100, '1'],
            ['temperature', t.vitals.temperature, 30, 43, '0.1'],
          ] as const).map(([key, label, min, max, step]) => (
            <label key={key} className="space-y-1 text-sm font-medium">
              <span>{label} ({min}–{max})</span>
              <input
                type="number"
                inputMode="decimal"
                min={min}
                max={max}
                step={step}
                value={draft[key]}
                onChange={(event) => setDraft((current) => ({ ...current, [key]: event.target.value }))}
                className={inputClass}
              />
            </label>
          ))}
        </div>
        <label className="block space-y-1 text-sm font-medium">
          <span>{t.vitals.glucoseUnit}</span>
          <select
            value={draft.bzUnit}
            onChange={(event) => setDraft((current) => ({ ...current, bzUnit: event.target.value as VitalDraft['bzUnit'], bz: '' }))}
            className={inputClass}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="mmol/L">mmol/L</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm font-medium">
          <span>{t.vitals.note}</span>
          <textarea
            rows={2}
            maxLength={500}
            value={draft.note}
            onChange={(event) => setDraft((current) => ({ ...current, note: event.target.value }))}
            className={inputClass}
          />
        </label>
        {formError && <p role="alert" className="text-sm text-red-800">{formError}</p>}
        <div className="flex gap-2">
          <button type="button" onClick={() => setEditing(null)} className="min-h-11 rounded-lg border px-3 text-sm">{t.reset.cancel}</button>
          <button type="submit" className="min-h-11 rounded-lg bg-red-700 px-3 text-sm font-semibold text-white">
            {editing === 'new' ? t.vitals.saveMeasurement : t.crewModal.saveChanges}
          </button>
        </div>
      </form>
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="crew-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
      className="m-0 h-dvh max-h-dvh w-screen max-w-none overflow-y-auto rounded-none bg-white p-4 text-slate-900 shadow-xl backdrop:bg-slate-950/70 sm:m-auto sm:h-auto sm:max-h-[92dvh] sm:w-[95vw] sm:max-w-4xl sm:rounded-2xl sm:p-6"
    >
      <header className="flex items-start justify-between gap-3">
        <h2 id="crew-modal-title" className="text-xl font-bold">{t.crewModal.title}</h2>
        <button type="button" onClick={onClose} className="min-h-11 shrink-0 rounded-lg px-2 font-semibold text-red-700">
          {t.crewModal.close}
        </button>
      </header>

      <div className="mt-4 grid min-w-0 gap-6 lg:grid-cols-2">
      <div className="min-w-0 space-y-3 text-sm">
        <section aria-labelledby="flight-title" className="rounded-xl border border-slate-200 p-3">
          <h3 id="flight-title" className="font-bold">{t.flight.title}</h3>
          <p className="mt-1 text-slate-600">{t.flight.optional}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {([
              ['flightNumber', t.flight.flightNumber, 20],
              ['seat', t.flight.seat, 10],
              ['age', t.flight.age, 3],
            ] as const).map(([field, label, maxLength]) => (
              <label key={field} className="space-y-1">
                <span>{label}</span>
                <input
                  type="text"
                  inputMode={field === 'age' ? 'numeric' : 'text'}
                  maxLength={maxLength}
                  value={state.flightInfo[field]}
                  onChange={(event) => onChangeFlight({ ...state.flightInfo, [field]: event.target.value })}
                  className={inputClass}
                />
              </label>
            ))}
            <label className="space-y-1">
              <span>{t.flight.sex}</span>
              <select
                value={state.flightInfo.sex}
                onChange={(event) => onChangeFlight({ ...state.flightInfo, sex: event.target.value })}
                className={inputClass}
              >
                <option value="">—</option>
                {(['m', 'f', 'd'] as const).map((value) => (
                  <option key={value} value={value}>{t.flight.sexOptions[value]}</option>
                ))}
              </select>
            </label>
          </div>
        </section>
        {rows.length === 0 && <p className="text-slate-600">{t.crewModal.empty}</p>}
        {summaryRows.map(({ label, value }) => (
          <p key={label} className="break-words rounded-lg bg-slate-50 p-3">
            <strong>{label}:</strong> {value}
          </p>
        ))}
      </div>

      <section aria-labelledby="crew-history-title" className="min-w-0 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 id="crew-history-title" className="font-bold">{t.crewModal.vitalHistory}</h3>
          <button type="button" onClick={() => startEdit('new')} className="min-h-11 rounded-lg bg-red-700 px-3 text-sm font-semibold text-white">
            {t.crewModal.add}
          </button>
        </div>

        {editing === 'new' && entryForm()}

        <ol className="space-y-3">
          {history.map((entry) => {
            const severity = worstSeverity(entry, language)
            return (
            <li key={entry.id} className={`rounded-xl border p-3 text-sm ${severity === 'critical' ? 'border-red-300 bg-red-50' : severity === 'warning' ? 'border-orange-300 bg-orange-50' : 'border-slate-200'}`}>
              <p className="font-semibold">
                {t.vitals.timestamp}: {new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(entry.timestamp))}
              </p>
              {createVitalRows(entry, language).map(({ label, value }) => (
                <p key={label} className="mt-1 break-words"><strong>{label}:</strong> {value}</p>
              ))}
              {getVitalWarnings(entry, language).map((warning) => (
                <p key={warning.label} className={`mt-2 flex items-center gap-2 font-semibold ${warning.severity === 'critical' ? 'text-red-700' : 'text-orange-700'}`}>
                  <AlertTriangle size={16} aria-hidden="true" />
                  {warning.label}: {warning.message}
                </p>
              ))}
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={() => startEdit(entry)} className="min-h-11 rounded-lg px-2 font-medium text-red-700 underline">{t.crewModal.edit}</button>
                <button
                  type="button"
                  onClick={() => {
                    if (editing !== 'new' && editing?.id === entry.id) setEditing(null)
                    onRequestDelete(entry.id)
                  }}
                  className="min-h-11 rounded-lg px-2 font-medium text-red-700 underline"
                >
                  {t.crewModal.delete}
                </button>
              </div>
              {editing !== 'new' && editing?.id === entry.id && entryForm()}
            </li>
            )
          })}
        </ol>
      </section>
      </div>

      <footer className="mt-6 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 text-sm">
        <button type="button" onClick={copyText} className="min-h-12 rounded-lg bg-slate-100 px-2 font-medium">{t.export.copyText}</button>
        <button type="button" onClick={saveImage} className="min-h-12 rounded-lg bg-slate-100 px-2 font-medium">{t.export.savePng}</button>
        <button type="button" onClick={shareImage} className="min-h-12 rounded-lg bg-slate-100 px-2 font-medium">{t.export.share}</button>
        <button type="button" onClick={onRequestReset} className="min-h-12 rounded-lg bg-red-700 px-2 font-semibold text-white">{t.reset.button}</button>
      </footer>
      {status && <p role="status" className="mt-3 text-sm text-slate-700">{status}</p>}
      {storageError && <p role="alert" className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{storageError}</p>}
      {manualCopy && (
        <label className="mt-3 block text-sm">
          {t.export.copyManually}
          <textarea readOnly value={createHandoverText(state, language)} onFocus={(event) => event.target.select()} className="mt-2 w-full rounded-lg border p-2" rows={6} />
        </label>
      )}
    </dialog>
  )
}
