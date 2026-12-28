// Calcul de l'allure moyenne en min/km
export function calculatePace(distance, duration) {
  if (
    !Number.isFinite(distance) ||
    !Number.isFinite(duration) ||
    distance <= 0 ||
    duration <= 0
  ) {
    return null
  }

  const totalSeconds = duration * 60

  const secondsPerKm = Math.round(totalSeconds / distance)

  const minutes = Math.floor(secondsPerKm / 60)
  const seconds = secondsPerKm % 60

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

// Calcul des statistiques des dernières courses
export default function calculateRunningStats(runs) {
  if (!Array.isArray(runs)) {
    throw new TypeError('Les courses doivent être un tableau.')
  }

  const runsCount = runs.length

  // Cas d'un utilisateur sans activité
  if (runsCount === 0) {
    return {
      runsCount: 0,
      totalDistance: 0,
      averageDistance: null,
      totalDuration: 0,
      averageDuration: null,
      averagePace: null,
      longestDistance: null,
    }
  }

  // Vérification des distances
  const hasValidDistances = runs.every(
    (run) => Number.isFinite(run?.distance) && run.distance > 0
  )

  // Vérification des durées
  const hasValidDurations = runs.every(
    (run) => Number.isFinite(run?.duration) && run.duration > 0
  )

  // Distance cumulée
  const totalDistance = hasValidDistances
    ? runs.reduce((total, run) => total + run.distance, 0)
    : null

  // Durée cumulée
  const totalDuration = hasValidDurations
    ? runs.reduce((total, run) => total + run.duration, 0)
    : null

  // Distance moyenne
  const averageDistance = hasValidDistances
    ? Number((totalDistance / runsCount).toFixed(2))
    : null

  // Durée moyenne
  const averageDuration = hasValidDurations
    ? Number((totalDuration / runsCount).toFixed(1))
    : null

  // Distance de la sortie la plus longue
  const longestDistance = hasValidDistances
    ? Math.max(...runs.map((run) => run.distance))
    : null

  // Allure moyenne globale
  const averagePace = calculatePace(
    totalDistance,
    totalDuration
  )

  return {
    runsCount,
    totalDistance: hasValidDistances
      ? Number(totalDistance.toFixed(2))
      : null,
    averageDistance,
    totalDuration,
    averageDuration,
    averagePace,
    longestDistance,
  }
}