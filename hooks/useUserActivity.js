'use client'

import { useEffect, useState } from 'react'
import fetchUserActivity, {
  UserActivityRequestError,
} from '@/lib/userActivityClient'

export default function useUserActivity(startWeek, endWeek) {
  const [sessions, setSessions] = useState([])
  const [loadError, setLoadError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSessions() {
      setIsLoading(true)
      setLoadError('')

      try {
        const data = await fetchUserActivity(startWeek, endWeek, {
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setSessions(data)
        }
      } catch (error) {
        // Ignorer les requêtes annulées
        if (controller.signal.aborted) return

        setSessions([])

        // Gestion de la session expirée
        if (
          error instanceof UserActivityRequestError &&
          (error.status === 401 || error.status === 403)
        ) {
          window.location.replace('/')
          return
        }

        // Gestion des autres erreurs
        setLoadError(
          error instanceof Error
            ? error.message
            : 'Erreur de chargement des séances.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadSessions()

    // Annulation de la requête précédente
    return () => controller.abort()
  }, [startWeek, endWeek])

  return { sessions, loadError, isLoading }
}