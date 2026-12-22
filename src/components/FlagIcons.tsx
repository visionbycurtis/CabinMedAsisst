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
      {code === 'pl' && (
        <><path fill="#fff" d="M0 0h60v20H0z" /><path fill="#DC143C" d="M0 20h60v20H0z" /></>
      )}
      {code === 'cs' && (
        <><path fill="#fff" d="M0 0h60v20H0z" /><path fill="#D7141A" d="M0 20h60v20H0z" /><path fill="#11457E" d="M0 0v40l30-20z" /></>
      )}
      {code === 'sk' && (
        <>
          <path fill="#fff" d="M0 0h60v13.33H0z" /><path fill="#0B4EA2" d="M0 13.33h60v13.34H0z" />
          <path fill="#EE1C25" d="M0 26.67h60V40H0z" />
          <path fill="#fff" d="M14 11h18v15c0 7-9 10-9 10s-9-3-9-10z" />
          <path fill="#EE1C25" d="M16 13h14v13c0 5-7 8-7 8s-7-3-7-8z" />
          <path stroke="#fff" strokeWidth="2" d="M23 15v15m-5-9h10m-9 5h8" />
        </>
      )}
      {code === 'hu' && (
        <><path fill="#CE2939" d="M0 0h60v13.33H0z" /><path fill="#fff" d="M0 13.33h60v13.34H0z" /><path fill="#477050" d="M0 26.67h60V40H0z" /></>
      )}
      {code === 'ro' && (
        <><path fill="#002B7F" d="M0 0h20v40H0z" /><path fill="#FCD116" d="M20 0h20v40H20z" /><path fill="#CE1126" d="M40 0h20v40H40z" /></>
      )}
      {code === 'uk' && (
        <><path fill="#0057B7" d="M0 0h60v20H0z" /><path fill="#FFD700" d="M0 20h60v20H0z" /></>
      )}
      {code === 'hr' && (
        <>
          <path fill="#FF0000" d="M0 0h60v13.33H0z" /><path fill="#fff" d="M0 13.33h60v13.34H0z" />
          <path fill="#171796" d="M0 26.67h60V40H0z" />
          <path fill="#fff" stroke="#171796" d="M24 10h12v17l-6 4-6-4z" />
          <path fill="#FF0000" d="M25 12h4v4h-4zm8 0h3v4h-3zm-4 4h4v4h-4zm-4 4h4v4h-4zm8 0h3v4h-3z" />
        </>
      )}
      {code === 'sr' && (
        <>
          <path fill="#C6363C" d="M0 0h60v13.33H0z" /><path fill="#0C4076" d="M0 13.33h60v13.34H0z" />
          <path fill="#fff" d="M0 26.67h60V40H0z" />
          <path fill="#fff" stroke="#C6363C" d="M16 11h13v13l-6.5 6-6.5-6z" />
          <path fill="#C6363C" d="M18 14h9v9l-4.5 4-4.5-4z" />
          <path stroke="#fff" strokeWidth="2" d="M22.5 16v8m-4-4h8" />
        </>
      )}
      {code === 'bs' && (
        <>
          <path fill="#002395" d="M0 0h60v40H0z" />
          <path fill="#FECB00" d="M14 0h27L14 40z" />
          <path fill="#fff" d="m8 4 1 2h2l-1.6 1.2.6 2-2-1.2-1.8 1.2.6-2L5 6h2zm5 7 1 2h2l-1.6 1.2.6 2-2-1.2-1.8 1.2.6-2L10 13h2zm5 7 1 2h2l-1.6 1.2.6 2-2-1.2-1.8 1.2.6-2L15 20h2zm5 7 1 2h2l-1.6 1.2.6 2-2-1.2-1.8 1.2.6-2L20 27h2z" />
        </>
      )}
      {code === 'sl' && (
        <>
          <path fill="#fff" d="M0 0h60v13.33H0z" /><path fill="#005DA4" d="M0 13.33h60v13.34H0z" />
          <path fill="#ED1C24" d="M0 26.67h60V40H0z" />
          <path fill="#fff" stroke="#005DA4" d="M11 8h17v14l-8.5 6L11 22z" />
          <path fill="#005DA4" d="m13 19 6-5 3 3 4-3v7l-6.5 5-6.5-5z" />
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
      {code === 'el' && (
        <>
          <path fill="#0D5EAF" d="M0 0h60v40H0z" />
          <path fill="#fff" d="M0 4.444h60v4.445H0zm0 8.889h60v4.445H0zm0 8.889h60v4.445H0zm0 8.889h60v4.445H0z" />
          <path fill="#0D5EAF" d="M0 0h22.222v22.222H0z" />
          <path fill="#fff" d="M8.889 0h4.444v22.222H8.889zM0 8.889h22.222v4.444H0z" />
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
