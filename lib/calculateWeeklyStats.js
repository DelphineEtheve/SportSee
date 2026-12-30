import getCalendarWeek from './getCalendarWeek.js'
import calculateRunningStats from './calculateRunningStats.js'
import { toDateKey } from './dateUtils.js'

// Nombre maximal de semaines complètes analysées
const MAX_COMPLETE_WEEKS = 4

// Calcul des statistiques hebdomadaires
export default function calculateWeeklyStats(
  sessions,
  createdAt,
  referenceDate = new Date()
) {
  // Vérification des activités
  if (!Array.isArray(sessions)) {
    throw new TypeError(
      'Les activités doivent être un tableau.'
    )
  }

  // Vérification de la date de référence
  if (
    !(referenceDate instanceof Date) ||
    Number.isNaN(referenceDate.getTime())
  ) {
    throw new Error('Date de référence invalide.')
  }

  // Vérification de la date d'inscription
  if (
    typeof createdAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(createdAt) ||
    createdAt > toDateKey(referenceDate)
  ) {
    throw new Error("Date d'inscription absente ou invalide.")
  }

  // Construction des quatre dernières semaines complètes
  const completedWeeks = Array.from(
    { length: MAX_COMPLETE_WEEKS },
    (_, index) => {
      const weekOffset = index - MAX_COMPLETE_WEEKS

      const { start, end } = getCalendarWeek(
        weekOffset,
        referenceDate
      )

      return {
        start: toDateKey(start),
        end: toDateKey(end),
      }
    }
  )

  // Exclusion des semaines antérieures à l'inscription
  // et de la semaine d'inscription si elle est incomplète
  const availableWeeks = completedWeeks.filter(
    (week) => week.start >= createdAt
  )

  // Calcul des statistiques de chaque semaine
  const weeks = availableWeeks.map(({ start, end }) => {

    // Sélection des courses réalisées pendant la semaine
    const weeklySessions = sessions.filter(
      (session) =>
        typeof session?.date === 'string' &&
        session.date >= start &&
        session.date <= end
    )

    // Réutilisation des calculs statistiques existants
    const stats = calculateRunningStats(weeklySessions)

    return {
      start,
      end,
      runsCount: stats.runsCount,
      totalDistance: stats.totalDistance,
    }
  })

  const weeksCount = weeks.length

  // Cas d'un utilisateur récemment inscrit
  if (weeksCount === 0) {
    return {
      weeksCount: 0,
      weeks: [],
      averageWeeklyDistance: null,
      averageWeeklyRuns: null,
    }
  }

  // Nombre total de séances
  const totalRuns = weeks.reduce(
    (total, week) => total + week.runsCount,
    0
  )

  // Vérification de la disponibilité des distances
  const hasValidDistances = weeks.every(
    (week) => Number.isFinite(week.totalDistance)
  )

  // Conversion des distances en centièmes de kilomètre
  // pour limiter les imprécisions des nombres décimaux
  const totalDistanceInHundredths = hasValidDistances
     ? weeks.reduce(
          (total, week) =>
            total + Math.round(week.totalDistance * 100),
            0
        )
     : null

   // Calcul et arrondi de la distance hebdomadaire moyenne
   const averageWeeklyDistance = hasValidDistances
      ? Math.round(totalDistanceInHundredths / weeksCount) / 100
      : null

  // Fréquence hebdomadaire moyenne
  const averageWeeklyRuns = Number(
    (totalRuns / weeksCount).toFixed(2)
  )

  return {
    weeksCount,
    weeks,
    averageWeeklyDistance,
    averageWeeklyRuns,
  }
}

// Analyse de l'atteinte de l'objectif hebdomadaire
export function summarizeWeeklyGoal(weeks, weeklyGoal) {
  // Vérification de la présence d'un objectif valide
  const hasGoal =
    Number.isInteger(weeklyGoal) && weeklyGoal > 0

  // Nombre de semaines où l'objectif actuel
  // a été atteint ou dépassé
  const weeksAtGoal =
    hasGoal && weeks.length > 0
      ? weeks.filter(
          (week) => week.runsCount >= weeklyGoal
        ).length
      : null

  // Nombre de semaines sans course enregistrée
  const weeksWithoutRuns = weeks.filter(
    (week) => week.runsCount === 0
  ).length

  return {
    weeksAtGoal,
    weeksWithoutRuns,
  }
}