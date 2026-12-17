import { getSkmelOptionLabel, getTranslation } from '../data/translations'
import { QUICK_CHECK_IDS, type AppState, type CrewLang, type SkmelCategory, type VitalEntry } from '../types/medical'
import { getVitalWarnings, type Severity } from './vitalWarnings'

export interface HandoverRow {
  label: string
  value: string
  severity?: Severity
}

export interface HandoverImage {
  blob: Blob
  filename: string
}

const categories: SkmelCategory[] = ['s', 'k', 'a', 'm', 'e', 'l']

export function createVitalRows(entry: VitalEntry, language: CrewLang): HandoverRow[] {
  const t = getTranslation(language)
  const rows: HandoverRow[] = []
  if (entry.bp) rows.push({ label: t.vitals.bp, value: `${entry.bp} ${t.vitals.units.bp}` })
  if (entry.hr !== undefined) rows.push({ label: t.vitals.hr, value: `${entry.hr} ${t.vitals.units.hr}` })
  if (entry.bz !== undefined) rows.push({ label: t.vitals.bz, value: `${entry.bz} ${entry.bzUnit ?? ''}`.trim() })
  if (entry.spo2 !== undefined) rows.push({ label: t.vitals.spo2, value: `${entry.spo2} ${t.vitals.units.spo2}` })
  if (entry.temperature !== undefined) rows.push({ label: t.vitals.temperature, value: `${entry.temperature} ${t.vitals.units.temperature}` })
  if (entry.note?.trim()) rows.push({ label: t.vitals.note, value: entry.note.trim().replace(/\s+/gu, ' ') })
  return rows
}

function warningRows(entry: VitalEntry, language: CrewLang): HandoverRow[] {
  return getVitalWarnings(entry, language).map((warning) => ({
    label: `${warning.severity === 'critical' ? '⚠⚠' : '⚠'} ${warning.label}`,
    value: warning.message,
    severity: warning.severity,
  }))
}

function flightRows(state: AppState, language: CrewLang): HandoverRow[] {
  const t = getTranslation(language)
  const { flightNumber, seat, age, sex } = state.flightInfo
  const rows: HandoverRow[] = []
  if (flightNumber.trim()) rows.push({ label: t.flight.flightNumber, value: flightNumber.trim() })
  if (seat.trim()) rows.push({ label: t.flight.seat, value: seat.trim() })
  if (age.trim()) rows.push({ label: t.flight.age, value: age.trim() })
  if (sex) rows.push({ label: t.flight.sex, value: t.flight.sexOptions[sex as 'm' | 'f' | 'd'] ?? sex })
  return rows
}

export function createHandoverSummaryRows(state: AppState, language: CrewLang): HandoverRow[] {
  const t = getTranslation(language)
  const rows: HandoverRow[] = []

  rows.push(...flightRows(state, language))

  for (const category of categories) {
    const optionIds = state.skmelSelections.find((item) => item.category === category)?.optionIds ?? []
    if (optionIds.length > 0) {
      rows.push({
        label: t.skmel[category].label,
        value: optionIds.map((id) => getSkmelOptionLabel(language, category, id)).join(', '),
      })
    }
  }

  if (state.pain.level !== null || state.pain.regions.length > 0) {
    if (state.pain.level !== null) {
      rows.push({ label: t.pain.scaleLabel, value: `${state.pain.level} / 10` })
    }
    if (state.pain.regions.length > 0) {
      rows.push({
        label: t.pain.selectedRegions,
        value: state.pain.regions.map((region) => t.pain.regions[region]).join(', '),
      })
    }
  }

  for (const id of QUICK_CHECK_IDS) {
    const answer = state.quickCheck.find((entry) => entry.id === id)
    if (!answer) continue
    const answerLabel = answer.answer === 'yes' ? t.quickCheck.yes : answer.answer === 'no' ? t.quickCheck.no : t.quickCheck.unclear
    rows.push({
      label: t.quickCheck.questions[id],
      value: `${answerLabel} · ${new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(answer.timestamp))}`,
    })
  }

  return rows
}

export function createHandoverRows(state: AppState, language: CrewLang): HandoverRow[] {
  const t = getTranslation(language)
  const rows = createHandoverSummaryRows(state, language)
  const history = [...state.vitalHistory].sort((a, b) => b.timestamp.localeCompare(a.timestamp))
  history.forEach((entry: VitalEntry, index) => {
    rows.push({
      label: `${t.crewModal.vitalHistory} ${index + 1}`,
      value: new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(entry.timestamp)),
    })
    rows.push(...createVitalRows(entry, language))
    rows.push(...warningRows(entry, language))
  })

  return rows
}

export function createHandoverText(state: AppState, language: CrewLang): string {
  const rows = createHandoverRows(state, language)
  return [
    `CabinMed Assist — ${getTranslation(language).crewModal.title}`,
    ...(rows.length > 0 ? rows.map(({ label, value }) => `${label}: ${value}`) : [getTranslation(language).crewModal.empty]),
  ].join('\n')
}

function wrapText(context: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/u)) {
    const candidate = line ? `${line} ${word}` : word
    if (context.measureText(candidate).width <= width) {
      line = candidate
      continue
    }
    if (line) lines.push(line)
    line = ''
    for (const character of Array.from(word)) {
      if (line && context.measureText(line + character).width > width) {
        lines.push(line)
        line = ''
      }
      line += character
    }
  }
  if (line) lines.push(line)
  return lines.length > 0 ? lines : ['']
}

function filenameFor(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `CabinMed_Handover_${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}.png`
}

// Synchrones PNG-Rendering: navigator.share kann im selben Nutzer-Klick aufgerufen werden.
export function renderHandoverPng(state: AppState, language: CrewLang): HandoverImage {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas unavailable')

  const width = 720
  const padding = 44
  const scale = 2
  const lineHeight = 32
  const t = getTranslation(language)
  const rows = createHandoverRows(state, language)
  context.font = '20px system-ui, sans-serif'
  const lines = (rows.length ? rows.map(({ label, value }) => `${label}: ${value}`) : [t.crewModal.empty])
    .map((text) => wrapText(context, text, width - padding * 2))
  const height = 145 + lines.reduce((sum, group) => sum + group.length * lineHeight + 13, 0) + padding
  // Schutz vor zu großen Canvas-Allokationen auf Mobilgeräten.
  if (height * scale > 16000) throw new Error('Image too large')

  canvas.width = width * scale
  canvas.height = height * scale
  context.scale(scale, scale)
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, width, height)
  context.fillStyle = '#b91c1c'
  context.fillRect(0, 0, width, 11)
  context.fillStyle = '#0f172a'
  context.font = 'bold 30px system-ui, sans-serif'
  context.fillText('CabinMed Assist', padding, 67)
  context.font = '18px system-ui, sans-serif'
  context.fillStyle = '#475569'
  context.fillText(t.crewModal.title, padding, 100)
  context.fillStyle = '#e2e8f0'
  context.fillRect(padding, 121, width - padding * 2, 1)

  context.font = '20px system-ui, sans-serif'
  let y = 157
  lines.forEach((group, index) => {
    const severity = rows[index]?.severity
    context.fillStyle = severity === 'critical' ? '#dc2626' : severity === 'warning' ? '#ea580c' : '#0f172a'
    for (const line of group) {
      context.fillText(line, padding, y)
      y += lineHeight
    }
    y += 13
  })
  const base64 = canvas.toDataURL('image/png').split(',')[1]
  if (!base64) throw new Error('PNG unavailable')
  const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0))
  return { blob: new Blob([bytes], { type: 'image/png' }), filename: filenameFor(new Date()) }
}

export function downloadHandoverImage({ blob, filename }: HandoverImage): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export async function shareHandoverImage(
  state: AppState,
  language: CrewLang,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const image = renderHandoverPng(state, language)
  const file = typeof File === 'undefined' ? null : new File([image.blob], image.filename, { type: 'image/png' })
  let canShareFile = false
  try {
    canShareFile = !!file && !!navigator.share && !!navigator.canShare?.({ files: [file] })
  } catch {
    // Manche Browser werfen bei nicht unterstützten Dateien statt false zurück.
  }
  if (file && canShareFile) {
    try {
      await navigator.share({ files: [file], title: getTranslation(language).crewModal.title })
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && (error.name === 'AbortError' || error.name === 'NotAllowedError')) {
        return 'cancelled'
      }
      // Bei bewusstem Abbruch oder verweigerter Freigabe keinen Download erzwingen.
      if (!(error instanceof TypeError)) throw error
    }
  }
  downloadHandoverImage(image)
  return 'downloaded'
}
