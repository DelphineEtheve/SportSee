'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LogoutButton({ className }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setError('')
    setIsLoggingOut(true)

    try {
      const response = await fetch('/api/logout', { method: 'POST' })

      if (!response.ok) {
        throw new Error('La déconnexion a échoué. Réessayez.')
      }

      router.replace('/')
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'La déconnexion a échoué. Réessayez.',
      )
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? 'Déconnexion…' : 'Se déconnecter'}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  )
}