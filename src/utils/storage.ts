import type { AppScreen, AppState, CrewLang, PatientLang, SkmelCategory, SkmelSelection, VitalEntry } from '../types/medical'

const STORAGE_KEY = 'cabinmed-assist:state:v1'
const screens: AppScreen[] = ['crew-language', 'patient-language', 'intake']
const categories: SkmelCategory[] = ['s', 'k', 'a', 'm', 'e', 'l']

export const initialState = (): AppState => ({
  version: 1,
  screen: 'crew-language',
  crewLang: null,
  patientLang: null,
  skmelSelections: [],
  vitalHistory: [],
})

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isCrewLang = (value: unknown): value is CrewLang => value === 'de' || value === 'en'
const isPatientLang = (value: unknown): value is PatientLang =>
  value === 'de' || value === 'en' || value === 'ja'

const isSelection = (value: unknown): value is SkmelSelection =>
  isRecord(value) &&
  categories.includes(value.category as SkmelCategory) &&
  Array.isArray(value.optionIds) &&
  value.optionIds.every((id: unknown) => typeof id === 'string' && id.length > 0)

const isOptionalNumber = (value: unknown) =>
  value === undefined || (typeof value === 'number' && Number.isFinite(value))

const isVital = (value: unknown): value is VitalEntry =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  value.id.length > 0 &&
  typeof value.timestamp === 'string' &&
  !Number.isNaN(Date.parse(value.timestamp)) &&
  (value.bp === undefined || typeof value.bp === 'string') &&
  isOptionalNumber(value.hr) &&
  isOptionalNumber(value.bz) &&
  (value.bzUnit === undefined || value.bzUnit === 'mg/dL' || value.bzUnit === 'mmol/L') &&
  isOptionalNumber(value.spo2) &&
  isOptionalNumber(value.temperature) &&
  (value.note === undefined || typeof value.note === 'string')

const isAppState = (value: unknown): value is AppState =>
  isRecord(value) &&
  value.version === 1 &&
  screens.includes(value.screen as AppScreen) &&
  (value.crewLang === null || isCrewLang(value.crewLang)) &&
  (value.patientLang === null || isPatientLang(value.patientLang)) &&
  Array.isArray(value.skmelSelections) &&
  value.skmelSelections.every(isSelection) &&
  Array.isArray(value.vitalHistory) &&
  value.vitalHistory.every(isVital)

export function loadState(): AppState {
  try {
    if (typeof localStorage === 'undefined') return initialState()
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return initialState()
    const parsed: unknown = JSON.parse(stored)
    if (isAppState(parsed)) return parsed
    // Phase 1/2 verwendete "vitals"; die alte Form ohne Verlust übernehmen.
    if (isRecord(parsed) && Array.isArray(parsed.vitals)) {
      const { vitals, ...rest } = parsed
      const migrated = { ...rest, vitalHistory: vitals }
      if (isAppState(migrated)) return migrated
    }
    return initialState()
  } catch {
    // Kein Logging sensibler Daten. Bei defekten/gesperrten Speichern neu starten.
    return initialState()
  }
}

export type StorageResult = { ok: true } | { ok: false; reason: 'unavailable' | 'quota' }

export function saveState(state: AppState): StorageResult {
  if (!isAppState(state) || typeof localStorage === 'undefined') {
    return { ok: false, reason: 'unavailable' }
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return { ok: true }
  } catch (error) {
    return {
      ok: false,
      reason: error instanceof DOMException && error.name === 'QuotaExceededError' ? 'quota' : 'unavailable',
    }
  }
}

export function resetState(): StorageResult {
  try {
    if (typeof localStorage === 'undefined') return { ok: false, reason: 'unavailable' }
    localStorage.removeItem(STORAGE_KEY)
    return { ok: true }
  } catch {
    return { ok: false, reason: 'unavailable' }
  }
}
