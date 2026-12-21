import type {
  AppScreen,
  AppState,
  BodyRegion,
  CrewLang,
  FlightInfo,
  PainState,
  PatientLang,
  QuickCheckAnswer,
  QuickCheckEntry,
  QuickCheckId,
  SkmelCategory,
  SkmelSelection,
  Theme,
  VitalEntry,
} from '../types/medical'
import { BODY_REGIONS, PATIENT_LANGS, QUICK_CHECK_IDS } from '../types/medical'

const STORAGE_KEY = 'cabinmed-assist:state:v1'
const screens: AppScreen[] = ['crew-language', 'patient-language', 'intake']
const categories: SkmelCategory[] = ['s', 'k', 'a', 'm', 'e', 'l']
const quickCheckIds: readonly QuickCheckId[] = QUICK_CHECK_IDS

export const initialState = (): AppState => ({
  version: 1,
  screen: 'crew-language',
  crewLang: null,
  patientLang: null,
  skmelSelections: [],
  vitalHistory: [],
  pain: { level: null, regions: [] },
  quickCheck: [],
  flightInfo: { flightNumber: '', seat: '', age: '', sex: '' },
  theme: 'light',
})

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isCrewLang = (value: unknown): value is CrewLang => value === 'de' || value === 'en'
const isPatientLang = (value: unknown): value is PatientLang =>
  typeof value === 'string' && (PATIENT_LANGS as readonly string[]).includes(value)
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark'
const isQuickCheckAnswer = (value: unknown): value is QuickCheckAnswer =>
  value === 'yes' || value === 'no' || value === 'unclear'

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

const isPain = (value: unknown): value is PainState =>
  isRecord(value) &&
  (value.level === null || (typeof value.level === 'number' && value.level >= 0 && value.level <= 10)) &&
  Array.isArray(value.regions) &&
  value.regions.every((region: unknown) => BODY_REGIONS.includes(region as BodyRegion))

const isQuickCheck = (value: unknown): value is QuickCheckEntry =>
  isRecord(value) &&
  quickCheckIds.includes(value.id as QuickCheckId) &&
  isQuickCheckAnswer(value.answer) &&
  typeof value.timestamp === 'string' &&
  !Number.isNaN(Date.parse(value.timestamp))

const isFlightInfo = (value: unknown): value is FlightInfo =>
  isRecord(value) &&
  typeof value.flightNumber === 'string' &&
  typeof value.seat === 'string' &&
  typeof value.age === 'string' &&
  typeof value.sex === 'string'

// Ältere gespeicherte Zustände enthalten die neuen Felder noch nicht; sie werden
// beim Laden mit Standardwerten ergänzt.
type StoredAppState = Omit<AppState, 'pain' | 'quickCheck' | 'flightInfo' | 'theme'> & {
  pain?: PainState
  quickCheck?: QuickCheckEntry[]
  flightInfo?: FlightInfo
  theme?: Theme
}

const isStoredState = (value: unknown): value is StoredAppState =>
  isRecord(value) &&
  value.version === 1 &&
  screens.includes(value.screen as AppScreen) &&
  (value.crewLang === null || isCrewLang(value.crewLang)) &&
  (value.patientLang === null || isPatientLang(value.patientLang)) &&
  Array.isArray(value.skmelSelections) &&
  value.skmelSelections.every(isSelection) &&
  Array.isArray(value.vitalHistory) &&
  value.vitalHistory.every(isVital) &&
  (value.pain === undefined || isPain(value.pain)) &&
  (value.quickCheck === undefined || (Array.isArray(value.quickCheck) && value.quickCheck.every(isQuickCheck))) &&
  (value.flightInfo === undefined || isFlightInfo(value.flightInfo)) &&
  (value.theme === undefined || isTheme(value.theme))

function normalize(stored: StoredAppState): AppState {
  const base = initialState()
  return {
    ...base,
    ...stored,
    pain: stored.pain ?? base.pain,
    quickCheck: stored.quickCheck ?? base.quickCheck,
    flightInfo: stored.flightInfo ?? base.flightInfo,
    theme: stored.theme ?? base.theme,
  }
}

export function loadState(): AppState {
  try {
    if (typeof localStorage === 'undefined') return initialState()
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return initialState()
    const parsed: unknown = JSON.parse(stored)
    if (isStoredState(parsed)) return normalize(parsed)
    // Phase 1/2 verwendete "vitals"; die alte Form ohne Verlust übernehmen.
    if (isRecord(parsed) && Array.isArray(parsed.vitals)) {
      const { vitals, ...rest } = parsed
      const migrated = { ...rest, vitalHistory: vitals }
      if (isStoredState(migrated)) return normalize(migrated)
    }
    return initialState()
  } catch {
    // Kein Logging sensibler Daten. Bei defekten/gesperrten Speichern neu starten.
    return initialState()
  }
}

export type StorageResult = { ok: true } | { ok: false; reason: 'unavailable' | 'quota' }

export function saveState(state: AppState): StorageResult {
  if (!isStoredState(state) || typeof localStorage === 'undefined') {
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
