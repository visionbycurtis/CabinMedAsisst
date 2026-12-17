import { Angry, Frown, Meh, Smile } from 'lucide-react'
import { getTranslation } from '../data/translations'
import type { BodyRegion, PainState } from '../types/medical'
import { BodySchema } from './BodySchema'

interface Props {
  language: string
  pain: PainState
  onChange: (pain: PainState) => void
}

const LEVEL_COLOR = [
  'bg-green-500', 'bg-green-500', 'bg-green-400', 'bg-green-400',
  'bg-yellow-400', 'bg-yellow-400', 'bg-yellow-400',
  'bg-orange-400', 'bg-orange-500',
  'bg-red-500', 'bg-red-600',
]

function FaceIcon({ level }: { level: number }) {
  const props = { size: 22, 'aria-hidden': true as const }
  if (level <= 3) return <Smile {...props} />
  if (level <= 6) return <Meh {...props} />
  if (level <= 8) return <Frown {...props} />
  return <Angry {...props} />
}

export function ScreenPain({ language, pain, onChange }: Props) {
  const t = getTranslation(language)

  function setLevel(level: number) {
    onChange({ ...pain, level: pain.level === level ? null : level })
  }

  function toggleRegion(region: BodyRegion) {
    const regions = pain.regions.includes(region)
      ? pain.regions.filter((current) => current !== region)
      : [...pain.regions, region]
    onChange({ ...pain, regions })
  }

  return (
    <div className="space-y-6">
      <section aria-labelledby="pain-scale-title">
        <h3 id="pain-scale-title" className="text-lg font-bold">{t.pain.scaleLabel}</h3>
        <p className="mt-1 text-sm text-slate-600">{t.pain.prompt}</p>
        <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
          <span>{t.pain.noPain} (0)</span>
          <span>{t.pain.worstPain} (10)</span>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-2 sm:grid-cols-11" role="group" aria-label={t.pain.scaleLabel}>
          {Array.from({ length: 11 }, (_, level) => {
            const selected = pain.level === level
            return (
              <button
                key={level}
                type="button"
                aria-pressed={selected}
                aria-label={`${t.pain.scaleLabel}: ${level}`}
                onClick={() => setLevel(level)}
                 className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-lg font-bold ${level <= 8 ? 'text-slate-950' : 'text-white'} ${LEVEL_COLOR[level]} ${selected ? 'ring-4 ring-red-900/40' : 'opacity-90'}`}
              >
                <FaceIcon level={level} />
                <span className="text-base leading-none">{level}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="pain-body-title">
        <h3 id="pain-body-title" className="text-lg font-bold">{t.pain.bodyTitle}</h3>
        <BodySchema language={language} selected={pain.regions} onToggle={toggleRegion} />
        {pain.regions.length > 0 ? (
          <div className="mt-2">
            <p className="text-sm font-semibold text-slate-600">{t.pain.selectedRegions}:</p>
            <ul className="mt-1 flex flex-wrap gap-2">
              {pain.regions.map((region) => (
                <li key={region} className="rounded-full bg-red-50 px-3 py-1 text-sm text-red-900">
                  {t.pain.regions[region]}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-2 text-sm text-slate-500">{t.pain.noneSelected}</p>
        )}
      </section>
    </div>
  )
}
