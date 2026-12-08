// Champs de saisie du panneau. La valeur est validée quand on quitte le champ ou qu'on appuie sur Entrée.
// Si le store refuse la valeur (règle métier), le champ reprend sa valeur précédente et un message s'affiche.

// 120.5 -> "120,5" (virgule décimale, comme dans l'interface en français)
export const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',')

// "120,5" ou "120.5" -> 120.5 ; texte vide ou illisible -> NaN (refusé ensuite par la règle RM9)
export const lireNombre = (texte) => {
  const t = texte.trim().replace(',', '.')
  return t === '' ? NaN : Number(t)
}

const finDeSaisie = (e) => {
  if (e.key === 'Enter') e.currentTarget.blur()
}

// Le champ est "non contrôlé" : key = texte affiché le recrée quand la valeur du store change (pivot, annulation...)
export function ChampNombre({ etiquette, valeur, onValider, unite = 'cm' }) {
  const texte = fmt(valeur)
  return (
    <label className="champ">
      <span>{etiquette}</span>
      <input
        key={texte}
        type="text"
        inputMode="decimal"
        defaultValue={texte}
        onKeyDown={finDeSaisie}
        onBlur={(e) => {
          if (e.target.value.trim() === texte) return
          const resultat = onValider(lireNombre(e.target.value))
          if (!resultat?.ok) e.target.value = texte
        }}
      />
      <small>{unite}</small>
    </label>
  )
}

export function ChampTexte({ etiquette, valeur, onValider }) {
  return (
    <label className="champ">
      <span>{etiquette}</span>
      <input
        key={valeur}
        type="text"
        defaultValue={valeur}
        onKeyDown={finDeSaisie}
        onBlur={(e) => {
          if (e.target.value === valeur) return
          const resultat = onValider(e.target.value)
          if (!resultat?.ok) e.target.value = valeur
        }}
      />
      <small />
    </label>
  )
}