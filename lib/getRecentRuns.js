import getUserActivity from '@/lib/getUserActivity'
import { toDateKey } from '@/lib/dateUtils'
import calculateWeeklyStats from '@/lib/calculateWeeklyStats'

// Nombre maximal de courses à transmettre à l'IA
const MAX_RECENT_RUNS = 10

// Période initiale de recherche : 8 semaines
const SEARCH_PERIOD_DAYS = 56

// Récupération des activités nécessaires au chatbot
export async function getChatActivityData(createdAt) {
  // Date de référence commune aux différents calculs
  const today = new Date()
  const endWeek = toDateKey(today)

  // Vérification de la date d'inscription
  if (
    typeof createdAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(createdAt) ||
    createdAt > endWeek
  ) {
    throw new Error(
      "Date d'inscription absente ou invalide."
    )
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

  // Calcul des statistiques des quatre dernières
  // semaines calendaires complètes
  const weeklyStats = calculateWeeklyStats(
    sessions,
    createdAt,
    today
  )

  // Sélection des dix dernières courses
  // de la plus récente à la plus ancienne
  const recentRuns = sessions
    .slice(-MAX_RECENT_RUNS)
    .reverse()

  return {
    recentRuns,
    weeklyStats,
  }
}

// Conservation de la fonction de récupération
// des dix dernières courses uniquement
export default async function getRecentRuns(createdAt) {
  const { recentRuns } = await getChatActivityData(createdAt)

  return recentRuns
}