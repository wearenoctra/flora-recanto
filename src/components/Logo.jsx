// Símbolo botânico da Flora Recanto redesenhado em vetor a partir das artes da marca.
// Para usar o arquivo oficial, troque o <svg> por <img src="images/logo.svg" ... />.
export function LogoMark({ size = 40, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 6v30" />
      <path d="M24 13l-6-5M24 13l6-5" />
      <path d="M24 20l-8.5-6.5M24 20l8.5-6.5" />
      <path d="M24 27.5l-10-7M24 27.5l10-7" />
      <path d="M12 31.5c0 7.5 5.4 11 12 11s12-3.5 12-11" />
    </svg>
  )
}

export default function Logo({ tone = 'dark', compact = false }) {
  return (
    <span className={`logo logo--${tone}`}>
      <LogoMark size={compact ? 34 : 40} />
      <span className="logo__text">
        <span className="logo__name">Flora Recanto</span>
        <span className="logo__sub">Plantas e acessórios</span>
      </span>
    </span>
  )
}
