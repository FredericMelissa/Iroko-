// Message de confirmation ou de refus (F-16, F-26) : disparaît seul après 4 secondes.
import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore.js'

export default function Messages() {
  const message = useStore((s) => s.message)
  const [masqueId, setMasqueId] = useState(null)

  useEffect(() => {
    if (!message) return
    const minuteur = setTimeout(() => setMasqueId(message.id), 4000)
    return () => clearTimeout(minuteur)
  }, [message])

  if (!message || message.id === masqueId) return null
  return (
    <div className={`message ${message.type}`} role="status">
      {message.texte}
    </div>
  )
}