// Logo d'accueil en 3D : une pièce dorée (le disque) portant l'arbre en relief, qui tourne lentement.
// Tout est fait en CSS : des disques empilés forment la tranche, l'arbre est empilé en couches pour avoir une épaisseur.
// Les mêmes couches existent des deux côtés : la pièce montre le logo à l'endroit en tournant.

function Arbre({ fill }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <g fill={fill}>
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

// Tranche de la pièce : 32 facettes rectangulaires autour du disque, comme un cylindre.
// Chaque facette est plus claire ou plus sombre selon sa position, comme si la lumière venait d'en haut à gauche.
const NB_FACETTES = 32
const FACETTES = Array.from({ length: NB_FACETTES }, (_, i) => {
  const angle = (360 / NB_FACETTES) * i
  const lumiere = 0.5 + 0.5 * Math.cos(((angle - 330) * Math.PI) / 180) // 1 = face à la lumière
  const mixer = (a, b) => Math.round(a + (b - a) * lumiere)
  const base = `rgb(${mixer(120, 238)}, ${mixer(80, 192)}, ${mixer(20, 96)})`
  const haut = `rgb(${mixer(150, 252)}, ${mixer(104, 226)}, ${mixer(36, 150)})`
  const bas = `rgb(${mixer(86, 170)}, ${mixer(56, 124)}, ${mixer(12, 52)})`
  return { angle, fond: `linear-gradient(180deg, ${haut} 0%, ${base} 45%, ${bas} 100%)` }
})
// Couches de l'arbre, du bas (proche du disque) vers le haut : plus on monte, plus la couleur est sombre
const COUCHES = [
  { k: 0.056, fill: '#6e5122', classe: 'arbre-relief' },
  { k: 0.064, fill: '#54391a' },
  { k: 0.072, fill: '#3d2a12' },
  { k: 0.08, fill: '#2a1f0e' },
]

export default function Logo3D() {
  return (
    <div className="logo3d" aria-hidden="true">
      <div className="logo3d-piece">
        {FACETTES.map((f) => (
          <span key={f.angle} className="logo3d-rim" style={{ '--a': `${f.angle}deg`, background: f.fond }} />
        ))}
        <span className="logo3d-face logo3d-av" />
        <span className="logo3d-face logo3d-ar" />
        {['av', 'ar'].map((cote) =>
          COUCHES.map((c) => (
            <span key={cote + c.k} className={`logo3d-arbre ${cote} ${c.classe || ''}`} style={{ '--k': c.k }}>
              <Arbre fill={c.fill} />
            </span>
          ))
        )}
      </div>
      <span className="logo3d-ombre" />
    </div>
  )
}
