import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import { AlertTriangle } from 'lucide-react'
import { translations } from '../data/translations'
import type { CrewLang, VitalEntry } from '../types/medical'
import { getVitalWarnings, worstSeverity } from '../utils/vitalWarnings'

export interface VitalDraft {
  sys: string
  dia: string
  hr: string
  bz: string
  bzUnit: 'mg/dL' | 'mmol/L'
  spo2: string
  temperature: string
  note: string
}

export const emptyVitalDraft = (): VitalDraft => ({
  sys: '', dia: '', hr: '', bz: '', bzUnit: 'mg/dL', spo2: '', temperature: '', note: '',
})

type NumericKey = 'sys' | 'dia' | 'hr' | 'bz' | 'spo2' | 'temperature'

export function draftFromEntry(entry?: VitalEntry): VitalDraft {
  if (!entry) return emptyVitalDraft()
  const [sys = '', dia = ''] = entry.bp?.split('/') ?? []
  return {
    sys, dia,
    hr: entry.hr?.toString() ?? '',
    bz: entry.bz?.toString() ?? '',
    bzUnit: entry.bzUnit ?? 'mg/dL',
    spo2: entry.spo2?.toString() ?? '',
    temperature: entry.temperature?.toString() ?? '',
    note: entry.note ?? '',
  }
}

export function entryFromDraft(
  draft: VitalDraft,
  existing?: VitalEntry,
): { entry: VitalEntry; error?: never } | { entry?: never; error: 'invalidInput' | 'incompleteBp' | 'emptyMeasurement' } {
  const fields: { key: NumericKey; min: number; max: number; step: number }[] = [
    { key: 'sys', min: 60, max: 260, step: 1 },
    { key: 'dia', min: 30, max: 160, step: 1 },
    { key: 'hr', min: 30, max: 220, step: 1 },
    { key: 'bz', min: draft.bzUnit === 'mg/dL' ? 20 : 1, max: draft.bzUnit === 'mg/dL' ? 600 : 33.3, step: draft.bzUnit === 'mg/dL' ? 1 : 0.1 },
    { key: 'spo2', min: 50, max: 100, step: 1 },
    { key: 'temperature', min: 30, max: 43, step: 0.1 },
  ]
  const values = Object.fromEntries(
    fields.map(({ key }) => [key, draft[key].trim() === '' ? undefined : Number(draft[key])]),
  ) as Record<NumericKey, number | undefined>

  if (fields.some(({ key, min, max, step }) => {
    const value = values[key]
    return value !== undefined && (
      !Number.isFinite(value) || value < min || value > max ||
      Math.abs(value / step - Math.round(value / step)) > 1e-8
    )
  }) || (values.sys !== undefined && values.dia !== undefined && values.sys <= values.dia) || draft.note.length > 500) {
    return { error: 'invalidInput' }
  }
  if ((values.sys === undefined) !== (values.dia === undefined)) return { error: 'incompleteBp' }
  if (Object.values(values).every((value) => value === undefined) && !draft.note.trim()) {
    return { error: 'emptyMeasurement' }
  }

  return {
    entry: {
      id: existing?.id ?? crypto.randomUUID(),
      timestamp: existing?.timestamp ?? new Date().toISOString(),
      ...(values.sys !== undefined && values.dia !== undefined && { bp: `${values.sys}/${values.dia}` }),
      ...(values.hr !== undefined && { hr: values.hr }),
      ...(values.bz !== undefined && { bz: values.bz, bzUnit: draft.bzUnit }),
      ...(values.spo2 !== undefined && { spo2: values.spo2 }),
      ...(values.temperature !== undefined && { temperature: values.temperature }),
      ...(draft.note.trim() && { note: draft.note.trim() }),
    },
  }
}

interface Props {
  crewLang: CrewLang
  draft: VitalDraft
  setDraft: Dispatch<SetStateAction<VitalDraft>>
  history: VitalEntry[]
  onAdd: (entry: VitalEntry) => void
  onDelete: (id: string) => void
}

export function ScreenVitals({ crewLang, draft, setDraft, history, onAdd, onDelete }: Props) {
  const t = translations[crewLang]
  const [formError, setFormError] = useState<'invalidInput' | 'incompleteBp' | 'emptyMeasurement' | null>(null)
  const [glucoseMin, glucoseMax] = draft.bzUnit === 'mg/dL' ? [20, 600] : [1, 33.3]
  const fields: { key: NumericKey; label: string; min: number; max: number; step: string; presets: string[] }[] = [
    { key: 'sys', label: t.vitals.systolic, min: 60, max: 260, step: '1', presets: ['120', '140'] },
    { key: 'dia', label: t.vitals.diastolic, min: 30, max: 160, step: '1', presets: ['80', '90'] },
    { key: 'hr', label: t.vitals.hr, min: 30, max: 220, step: '1', presets: ['60', '80', '100'] },
    { key: 'bz', label: t.vitals.bz, min: glucoseMin, max: glucoseMax, step: draft.bzUnit === 'mg/dL' ? '1' : '0.1', presets: draft.bzUnit === 'mg/dL' ? ['80', '120', '180'] : ['4.4', '6.7', '10.0'] },
    { key: 'spo2', label: t.vitals.spo2, min: 50, max: 100, step: '1', presets: ['95', '97', '99'] },
    { key: 'temperature', label: t.vitals.temperature, min: 30, max: 43, step: '0.1', presets: ['36.5', '37.0', '38.0'] },
  ]

  function setField(key: NumericKey, value: string) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = entryFromDraft(draft)
    if (result.error) {
      setFormError(result.error)
      return
    }
    onAdd(result.entry)
    setDraft(emptyVitalDraft())
    setFormError(null)
  }

  const sortedHistory = [...history].sort((a, b) => b.timestamp.localeCompare(a.timestamp))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <form onSubmit={save} noValidate className="space-y-5">
        <h3 className="text-lg font-bold">{t.vitals.bp} <span className="text-sm font-normal text-slate-600">({t.vitals.units.bp})</span></h3>
        <div className="grid grid-cols-2 gap-3">
          {fields.map(({ key, label, min, max, step, presets }) => (
            <div key={key} className={`space-y-2 ${key === 'sys' || key === 'dia' ? '' : 'col-span-2'}`}>
              <label htmlFor={`vital-${key}`} className="block font-semibold">
                {label}
                {key === 'hr' && ` (${t.vitals.units.hr})`}
                {key === 'spo2' && ` (${t.vitals.units.spo2})`}
                {key === 'temperature' && ` (${t.vitals.units.temperature})`}
              </label>
              {key === 'bz' && (
                <label className="block text-sm text-slate-600">
                  {t.vitals.glucoseUnit}
                  <select
                    value={draft.bzUnit}
                    onChange={(event) => setDraft((current) => ({ ...current, bzUnit: event.target.value as VitalDraft['bzUnit'], bz: '' }))}
                    className="mt-1 min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 text-slate-900"
                  >
                    <option value="mg/dL">mg/dL</option>
                    <option value="mmol/L">mmol/L</option>
                  </select>
                </label>
              )}
              <input
                id={`vital-${key}`}
                type="number"
                inputMode="decimal"
                min={min}
                max={max}
                step={step}
                value={draft[key]}
                onChange={(event) => setField(key, event.target.value)}
                className="min-h-12 w-full rounded-lg border border-slate-400 px-3 text-lg"
              />
              <p className="text-xs text-slate-600">{min}–{max}</p>
              <div role="group" className="flex flex-wrap gap-2" aria-label={`${label}: ${t.vitals.quickValues}`}>
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setField(key, preset)}
                    className="min-h-11 rounded-lg bg-slate-100 px-3 text-sm font-medium hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-red-700"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <label htmlFor="vital-note" className="block font-semibold">{t.vitals.note}</label>
        <textarea
          id="vital-note"
          rows={3}
          maxLength={500}
          placeholder={t.vitals.note}
          value={draft.note}
          onChange={(event) => setDraft((current) => ({ ...current, note: event.target.value }))}
          className="w-full rounded-lg border border-slate-400 p-3"
        />
        {formError && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">{t.vitals[formError]}</p>}
        <button type="submit" className="min-h-14 w-full rounded-xl bg-red-700 px-4 font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
          {t.vitals.saveMeasurement}
        </button>
      </form>

      <section aria-labelledby="history-title" className="space-y-3">
        <h3 id="history-title" className="text-lg font-bold">{t.intake.history}</h3>
        {sortedHistory.length === 0 && <p className="text-sm text-slate-600">{t.intake.emptyHistory}</p>}
        <ol className="space-y-3">
          {sortedHistory.map((entry) => {
            const severity = worstSeverity(entry, crewLang)
            const warnings = getVitalWarnings(entry, crewLang)
            return (
            <li
              key={entry.id}
              className={`rounded-xl border p-4 ${severity === 'critical' ? 'border-red-300 bg-red-50' : severity === 'warning' ? 'border-orange-300 bg-orange-50' : 'border-slate-200'}`}
            >
              <div className="flex items-start justify-between gap-2">
                <time dateTime={entry.timestamp} className="font-semibold">
                  {new Intl.DateTimeFormat(crewLang, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(entry.timestamp))}
                </time>
                <button
                  type="button"
                  aria-label={t.vitals.deleteMeasurement}
                  onClick={() => onDelete(entry.id)}
                  className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-medium text-red-700 underline"
                >
                  {t.crewModal.delete}
                </button>
              </div>
              <ul className="mt-2 space-y-1 text-sm">
                {entry.bp && <li>{t.vitals.bp}: {entry.bp} {t.vitals.units.bp}</li>}
                {entry.hr !== undefined && <li>{t.vitals.hr}: {entry.hr} {t.vitals.units.hr}</li>}
                {entry.bz !== undefined && <li>{t.vitals.bz}: {entry.bz} {entry.bzUnit ?? ''}</li>}
                {entry.spo2 !== undefined && <li>{t.vitals.spo2}: {entry.spo2} {t.vitals.units.spo2}</li>}
                {entry.temperature !== undefined && <li>{t.vitals.temperature}: {entry.temperature} {t.vitals.units.temperature}</li>}
                {entry.note && <li className="whitespace-pre-wrap break-words">{t.vitals.note}: {entry.note}</li>}
              </ul>
              {warnings.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm">
                  {warnings.map((warning) => (
                    <li key={warning.label + warning.message} className={`flex items-start gap-1.5 font-medium ${warning.severity === 'critical' ? 'text-red-700' : 'text-orange-700'}`}>
                      <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span><strong>{warning.label}:</strong> {warning.message}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
