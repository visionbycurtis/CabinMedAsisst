export type CrewLang = 'de' | 'en'
export type PatientLang = 'en' | 'de' | 'ja'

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
  bz?: number // Einheit wird mit der Eingabeoberfläche festgelegt.
  spo2?: number // Prozent
  temperature?: number // °C
  note?: string
}

export type AppScreen = 'crew-language' | 'patient-language' | 'intake'

export interface AppState {
  version: 1
  screen: AppScreen
  crewLang: CrewLang | null
  patientLang: PatientLang | null
  skmelSelections: SkmelSelection[]
  vitals: VitalEntry[]
}
