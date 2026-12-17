import { translations } from '../data/translations'
import type { CrewLang, VitalEntry } from '../types/medical'

export type Severity = 'warning' | 'critical'

export interface VitalWarning {
  severity: Severity
  label: string
  message: string
}

function parseSys(bp?: string): number | undefined {
  if (!bp) return undefined
  const sys = Number(bp.split('/')[0])
  return Number.isFinite(sys) ? sys : undefined
}

const MGDL_PER_MMOL = 18.0182

export function getVitalWarnings(entry: VitalEntry, language: CrewLang): VitalWarning[] {
  const t = translations[language]
  const warnings: VitalWarning[] = []

  if (entry.spo2 !== undefined) {
    if (entry.spo2 < 90) {
      warnings.push({ severity: 'critical', label: t.vitals.spo2, message: t.vitalWarnings.spo2Critical })
    } else if (entry.spo2 < 94) {
      warnings.push({ severity: 'warning', label: t.vitals.spo2, message: t.vitalWarnings.spo2Low })
    }
  }
  if (entry.hr !== undefined && (entry.hr < 50 || entry.hr > 110)) {
    warnings.push({ severity: 'warning', label: t.vitals.hr, message: t.vitalWarnings.hr })
  }
  const sys = parseSys(entry.bp)
  if (sys !== undefined && (sys < 90 || sys > 160)) {
    warnings.push({ severity: 'warning', label: t.vitals.systolic, message: t.vitalWarnings.sys })
  }
  if (entry.bz !== undefined) {
    const mgdl = entry.bzUnit === 'mmol/L' ? entry.bz * MGDL_PER_MMOL : entry.bz
    if (mgdl < 70 || mgdl > 200) {
      warnings.push({ severity: 'warning', label: t.vitals.bz, message: t.vitalWarnings.bz })
    }
  }
  if (entry.temperature !== undefined && (entry.temperature < 35.5 || entry.temperature > 38.5)) {
    warnings.push({ severity: 'warning', label: t.vitals.temperature, message: t.vitalWarnings.temperature })
  }

  return warnings
}

export function worstSeverity(entry: VitalEntry, language: CrewLang): Severity | null {
  const warnings = getVitalWarnings(entry, language)
  if (warnings.some((warning) => warning.severity === 'critical')) return 'critical'
  if (warnings.length > 0) return 'warning'
  return null
}
