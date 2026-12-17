import type { SVGProps } from 'react'
import { LANGUAGE_CHOICES, type LanguageCode } from '../data/translations'

export type FlagIconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  code: LanguageCode
}

// SVGs sind lokal und skalieren ohne Bilddateien oder Netzwerkzugriff.
// Der ausgeschriebene Sprachname samt Code bleibt auch neben der Flagge sichtbar.
export function FlagIcon({ code, width = 36, height = 24, ...props }: FlagIconProps) {
  const name = LANGUAGE_CHOICES.find((language) => language.code === code)?.name ?? code

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 60 40"
      width={width}
      height={height}
      role="img"
      aria-label={`${name} (${code})`}
      {...props}
    >
      {code === 'de' && (
        <>
          <path fill="#000" d="M0 0h60v13.333H0z" />
          <path fill="#D00A14" d="M0 13.333h60v13.334H0z" />
          <path fill="#FFCE00" d="M0 26.667h60V40H0z" />
        </>
      )}
      {code === 'en' && (
        <>
          <path fill="#012169" d="M0 0h60v40H0z" />
          <path stroke="#fff" strokeWidth="9" d="M0 0l60 40M60 0L0 40" />
          <path stroke="#C8102E" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
          <path stroke="#fff" strokeWidth="12" d="M30 0v40M0 20h60" />
          <path stroke="#C8102E" strokeWidth="6" d="M30 0v40M0 20h60" />
        </>
      )}
      {code === 'ja' && (
        <>
          <path fill="#fff" d="M0 0h60v40H0z" />
          <circle cx="30" cy="20" r="12" fill="#BC002D" />
        </>
      )}
      {code === 'es' && (
        <>
          <path fill="#AA151B" d="M0 0h60v40H0z" />
          <path fill="#F1BF00" d="M0 10h60v20H0z" />
        </>
      )}
      {code === 'fr' && (
        <>
          <path fill="#002395" d="M0 0h20v40H0z" />
          <path fill="#fff" d="M20 0h20v40H20z" />
          <path fill="#ED2939" d="M40 0h20v40H40z" />
        </>
      )}
      {code === 'tr' && (
        <>
          <path fill="#E30A17" d="M0 0h60v40H0z" />
          <circle cx="24" cy="20" r="11" fill="#fff" />
          <circle cx="29" cy="17" r="9" fill="#E30A17" />
          <path fill="#fff" d="m39 12 1.5 4.7h5l-4 3 1.5 4.8-4-3-4 3 1.5-4.8-4-3h5z" />
        </>
      )}
      {code === 'zh' && (
        <>
          <path fill="#DE2910" d="M0 0h60v40H0z" />
          <path fill="#FFDE00" d="m12 6 1.6 5h5.3l-4.3 3.2 1.6 5-4.2-3.1-4.3 3.1 1.6-5L5 11h5.3z" />
          <circle cx="25" cy="7" r="1.7" fill="#FFDE00" />
          <circle cx="30" cy="13" r="1.7" fill="#FFDE00" />
          <circle cx="29" cy="21" r="1.7" fill="#FFDE00" />
          <circle cx="24" cy="27" r="1.7" fill="#FFDE00" />
        </>
      )}
      {code === 'ar' && (
        <>
          {/* Arabisch ist eine Sprache, kein Staat: neutrales Sprachsymbol statt Landesflagge. */}
          <path fill="#0F766E" d="M0 0h60v40H0z" />
          <text x="30" y="29" fill="#fff" fontSize="27" textAnchor="middle" fontFamily="sans-serif">ع</text>
        </>
      )}
      <rect x=".5" y=".5" width="59" height="39" rx="1" fill="none" stroke="#64748B" strokeOpacity=".5" />
    </svg>
  )
}
