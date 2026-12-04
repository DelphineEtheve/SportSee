'use client'

import { useEffect, useState } from 'react'
import fetchUserActivity, {
  UserActivityRequestError,
} from '@/lib/userActivityClient'

export default function useUserActivity(startWeek, endWeek, initialSessions) {
  const [sessions, setSessions] = useState(initialSessions)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadSessions() {
      const data = await fetchUserActivity(startWeek, endWeek, {
        signal: controller.signal,
      })

      setSessions(data)
      setLoadError('')
    }

    loadSessions().catch((error) => {
      if (error instanceof DOMException && error.name === 'AbortError') return

      setSessions([])

      if (
        error instanceof UserActivityRequestError &&
        (error.status === 401 || error.status === 403)
      ) {
        window.location.replace('/')
        return
      }

      setLoadError(
        error instanceof Error ? error.message : 'Erreur de chargement des séances.',
      )
    })

    return () => controller.abort()
  }, [startWeek, endWeek])

  return { sessions, loadError }
}