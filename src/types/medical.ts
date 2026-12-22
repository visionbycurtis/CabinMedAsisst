export type CrewLang = 'de' | 'en'
export const PATIENT_LANGS = [
  'en', 'de', 'ja', 'es', 'pl', 'cs', 'sk', 'hu', 'ro', 'uk',
  'hr', 'sr', 'bs', 'sl', 'tr', 'el',
] as const
export type PatientLang = (typeof PATIENT_LANGS)[number]
export type Theme = 'light' | 'dark'

// Sprachunabhängige Schlüssel für SKAMEL; bestehende gespeicherte IDs bleiben gültig.
export type SkmelCategory = 's' | 'k' | 'a' | 'm' | 'e' | 'l'

export interface SkmelSelection {
  category: SkmelCategory
  optionIds: string[]
}

export interface VitalEntry {
  id: string
  timestamp: string // ISO 8601
  bp?: string // mmHg, z. B. "120/80"
  hr?: number // Schläge/min
  bz?: number
  bzUnit?: 'mg/dL' | 'mmol/L'
  spo2?: number // Prozent
  temperature?: number // °C
  note?: string
}

// Körperregionen für das Schmerz-Schema (sprachunabhängige IDs).
export type BodyRegion =
  | 'head'
  | 'chest'
  | 'abdomen'
  | 'back'
  | 'leftArm'
  | 'rightArm'
  | 'leftLeg'
  | 'rightLeg'

export const BODY_REGIONS: readonly BodyRegion[] = [
  'head',
  'chest',
  'abdomen',
  'back',
  'leftArm',
  'rightArm',
  'leftLeg',
  'rightLeg',
]

export interface PainState {
  level: number | null // 0–10
  regions: BodyRegion[]
}

export type QuickCheckAnswer = 'yes' | 'no' | 'unclear'

export const QUICK_CHECK_IDS = [
  'freeBreathing',
  'chestPressure',
  'aloneOnBoard',
  'needDoctor',
  'betterOrWorse',
] as const

export type QuickCheckId = (typeof QUICK_CHECK_IDS)[number]

export interface QuickCheckEntry {
  id: QuickCheckId
  answer: QuickCheckAnswer
  timestamp: string // ISO 8601
}

export interface FlightInfo {
  flightNumber: string
  seat: string
  age: string
  sex: string // '' | 'm' | 'f' | 'd'
}

export type AppScreen = 'crew-language' | 'patient-language' | 'intake'

export interface AppState {
  version: 1
  screen: AppScreen
  crewLang: CrewLang | null
  patientLang: PatientLang | null
  skmelSelections: SkmelSelection[]
  vitalHistory: VitalEntry[]
  pain: PainState
  quickCheck: QuickCheckEntry[]
  flightInfo: FlightInfo
  theme: Theme
}
