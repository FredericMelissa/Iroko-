// Chevauchements (F-22, RM8) : avertissement, jamais bloquant. Recalculé seulement quand les pièces changent.
import { useMemo } from 'react'
import { useStore } from './useStore.js'
import { avertissements } from '../domain/validation.js'

export function useChevauchements() {
  const pieces = useStore((s) => s.meuble.pieces)
  return useMemo(() => {
    const couples = avertissements(pieces)
    return { couples, ids: new Set(couples.flatMap((a) => a.ids)) }
  }, [pieces])
}