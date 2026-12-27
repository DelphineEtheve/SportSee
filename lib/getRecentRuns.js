import getUserActivity from '@/lib/getUserActivity'
import { toDateKey } from '@/lib/dateUtils'

// Nombre maximal de courses à récupérer
const MAX_RECENT_RUNS = 10

// Période initiale de recherche : 8 semaines
const SEARCH_PERIOD_DAYS = 56

export default async function getRecentRuns(createdAt) {
  // Détermination de la date de fin
  const today = new Date()
  const endWeek = toDateKey(today)

  // Vérification de la date d'inscription
  if (
    typeof createdAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(createdAt) ||
    createdAt > endWeek
  ) {
    throw new Error("Date d'inscription absente ou invalide.")
  }

  // Calcul de la période initiale de recherche
  const startDate = new Date(today)

  startDate.setDate(
    startDate.getDate() - (SEARCH_PERIOD_DAYS - 1)
  )

  const searchStart = toDateKey(startDate)

  // Éviter de rechercher des activités avant l'inscription
  const startWeek =
    createdAt > searchStart ? createdAt : searchStart

  // Récupération des activités récentes
  let sessions = await getUserActivity(startWeek, endWeek)

  // Vérification du format de la réponse
  if (!Array.isArray(sessions)) {
    throw new Error('Format des activités invalide.')
  }

  // Élargissement de la période si nécessaire
  if (
    sessions.length < MAX_RECENT_RUNS &&
    startWeek > createdAt
  ) {
    sessions = await getUserActivity(createdAt, endWeek)

    if (!Array.isArray(sessions)) {
      throw new Error('Format des activités invalide.')
    }
  }

  // Les séances sont triées par ordre croissant par l'API
  // Sélection des 10 dernières, de la plus récente à la plus ancienne
  return sessions.slice(-MAX_RECENT_RUNS).reverse()
}