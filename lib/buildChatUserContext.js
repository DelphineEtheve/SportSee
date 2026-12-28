import calculateRunningStats, {
  calculatePace,
} from './calculateRunningStats.js'

export default function buildChatUserContext(userInfo, userActivity) {
  // Récupération des informations utilisateur
  const { profile, statistics, weeklyGoal } = userInfo

  // Sélection des données utiles du profil
  const userProfile = {
    age: profile?.age ?? null,
    weight: profile?.weight ?? null,
    weeklyGoal: weeklyGoal ?? null,
  }

  // Conversion de la distance totale en nombre
  const rawDistance = statistics?.totalDistance

  const totalDistance =
    rawDistance != null && String(rawDistance).trim() !== ''
      ? Number(rawDistance)
      : null

  // Sélection des statistiques générales
  const globalStatistics = {
    totalDistance: Number.isFinite(totalDistance)
      ? totalDistance
      : null,
    totalSessions: statistics?.totalSessions ?? null,
    totalDuration: statistics?.totalDuration ?? null,
  }

  // Vérification du tableau des activités
  const sessions = Array.isArray(userActivity)
    ? userActivity
    : []

  // Formatage des dix dernières courses et des allures
  const recentRuns = sessions
    .filter((session) => typeof session?.date === 'string')
    .map((session) => ({
        date: session.date,
        distance: session.distance ?? null,
        duration: session.duration ?? null,
        pace: calculatePace(session.distance, session.duration),
        averageHeartRate: session.heartRate?.average ?? null,
    }))

  // Calcul des statistiques des dernières courses
  const recentStats = calculateRunningStats(recentRuns)

  // Construction du contexte sportif de l'utilisateur
  return {
    profile: userProfile,
    statistics: globalStatistics,
    recentRuns,
    recentStats,
  }
}