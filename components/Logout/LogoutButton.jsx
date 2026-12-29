'use client'

import { useState } from 'react'

import {
  notifySessionChange,
  SESSION_EVENTS,
} from '@/lib/sessionChannel'

export default function LogoutButton({ className }) {

  const [error, setError] = useState('')
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setError('')
    setIsLoggingOut(true)

    try {
      // Demande de déconnexion au backend
      const response = await fetch('/api/logout', {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error(
          'La déconnexion a échoué. Réessayez.'
        )
      }

      // Information des autres onglets
      notifySessionChange(SESSION_EVENTS.LOGOUT)

      // Retour vers la page de connexion
      window.location.replace('/')

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'La déconnexion a échoué. Réessayez.'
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
        {isLoggingOut
          ? 'Déconnexion…'
          : 'Se déconnecter'}
      </button>

      {error && <p role="alert">{error}</p>}
    </>
  )
}