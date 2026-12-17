import { useState } from 'react'
import { getTranslation } from '../data/translations'
import type { BodyRegion } from '../types/medical'

interface Props {
  language: string
  selected: BodyRegion[]
  onToggle: (region: BodyRegion) => void
}

const ACCENT = '#b91c1c'
const NEUTRAL = 'var(--body-neutral)'
const STROKE = 'var(--body-stroke)'

type View = 'front' | 'back'

export function BodySchema({ language, selected, onToggle }: Props) {
  const t = getTranslation(language)
  const [view, setView] = useState<View>('front')

  const isSelected = (region: BodyRegion) => selected.includes(region)
  const fill = (region: BodyRegion) => (isSelected(region) ? ACCENT : NEUTRAL)

  const region = (id: BodyRegion) => ({
    role: 'button' as const,
    'aria-pressed': isSelected(id),
    'aria-label': t.pain.regions[id],
    tabIndex: 0,
    onClick: () => onToggle(id),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onToggle(id)
      }
    },
    style: { cursor: 'pointer' } as React.CSSProperties,
  })

  // Gemeinsame Gliedmaßen + Kopf für beide Ansichten.
  const head = (
    <g {...region('head')}>
      <ellipse cx="100" cy="46" rx="30" ry="34" fill={fill('head')} stroke={STROKE} strokeWidth="2" />
    </g>
  )
  const leftArm = (
    <g {...region('leftArm')}>
      <rect x="38" y="92" width="26" height="104" rx="13" fill={fill('leftArm')} stroke={STROKE} strokeWidth="2" />
    </g>
  )
  const rightArm = (
    <g {...region('rightArm')}>
      <rect x="136" y="92" width="26" height="104" rx="13" fill={fill('rightArm')} stroke={STROKE} strokeWidth="2" />
    </g>
  )
  const leftLeg = (
    <g {...region('leftLeg')}>
      <rect x="72" y="228" width="24" height="126" rx="12" fill={fill('leftLeg')} stroke={STROKE} strokeWidth="2" />
    </g>
  )
  const rightLeg = (
    <g {...region('rightLeg')}>
      <rect x="104" y="228" width="24" height="126" rx="12" fill={fill('rightLeg')} stroke={STROKE} strokeWidth="2" />
    </g>
  )

  const torso = view === 'front' ? (
    <>
      <g {...region('chest')}>
        <rect x="68" y="86" width="64" height="66" rx="16" fill={fill('chest')} stroke={STROKE} strokeWidth="2" />
      </g>
      <g {...region('abdomen')}>
        <rect x="68" y="152" width="64" height="66" rx="16" fill={fill('abdomen')} stroke={STROKE} strokeWidth="2" />
      </g>
    </>
  ) : (
    <g {...region('back')}>
      <rect x="68" y="86" width="64" height="132" rx="16" fill={fill('back')} stroke={STROKE} strokeWidth="2" />
    </g>
  )

  return (
    <div className="space-y-3">
      <div role="group" aria-label={t.pain.bodyTitle} className="flex justify-center gap-2">
        {(['front', 'back'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setView(option)}
            aria-pressed={view === option}
            className={`min-h-11 rounded-lg px-4 text-sm font-semibold ${view === option ? 'bg-red-700 text-white' : 'bg-slate-100 text-slate-800'}`}
          >
            {option === 'front' ? t.pain.front : t.pain.back}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 200 380" className="mx-auto w-full max-w-xs" role="group" aria-label={t.pain.bodyTitle}>
        {head}
        {leftArm}
        {rightArm}
        {torso}
        {leftLeg}
        {rightLeg}
      </svg>
    </div>
  )
}
