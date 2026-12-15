// Icônes en SVG intégré : aucune bibliothèque à installer. Trait fin, couleur héritée du texte.
const CHEMINS = {
  curseur: <path d="M5 3l14 7-6 2-2 6z" />,
  dimensionner: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  points: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" />
    </>
  ),
  rectangle: <rect x="4" y="6" width="16" height="12" rx="1.5" />,
  annuler: (
    <>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 010 11H11" />
    </>
  ),
  retablir: (
    <>
      <path d="M15 14l5-5-5-5" />
      <path d="M20 9H9.5a5.5 5.5 0 000 11H13" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </>
  ),
  regle: (
    <>
      <path d="M4 17.5L17.5 4 20 6.5 6.5 20H4z" />
      <path d="M14 7.5l2.5 2.5" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1-.8-1.4-.8-2.4 0-.9.7-1.6 1.7-1.6H17a4 4 0 004-4c0-4.4-4-8.2-9-8.2z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7.5" r="1" />
      <circle cx="14.5" cy="7.5" r="1" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  dossier: <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
  base: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  copie: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 012-2h9" />
    </>
  ),
  corbeille: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />,
  pivot: (
    <>
      <path d="M20 12a8 8 0 11-2.6-5.9" />
      <path d="M20 4v4.5h-4.5" />
    </>
  ),
  chevron: <path d="M6 9l6 6 6-6" />,
  soleil: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  lune: <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />,
  pinceau: <path d="M14 4l6 6-7 7-4 1 1-4zM5 20l3-3" />,
}

export function Icone({ nom, taille = 18 }) {
  return (
    <svg
      className="icone"
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {CHEMINS[nom]}
    </svg>
  )
}

// Logo : un arbre sombre dans un disque doré
export function Logo({ taille = 28 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#dba84b" />
      <g fill="#2a1f0e">
        <circle cx="24" cy="16" r="8" />
        <circle cx="16" cy="21" r="6" />
        <circle cx="32" cy="21" r="6" />
        <circle cx="20" cy="26" r="5" />
        <circle cx="28" cy="26" r="5" />
        <path d="M22 28h4l1.6 12h-7.2z" />
      </g>
    </svg>
  )
}
