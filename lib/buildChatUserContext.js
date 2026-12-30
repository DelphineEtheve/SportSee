import calculateRunningStats, {
  calculatePace,
} from './calculateRunningStats.js'

export default function buildChatUserContext(
  userInfo,
  userActivity,
  weeklyStats = null
) {
  // Récupération du profil et de l'objectif hebdomadaire
  const { profile, weeklyGoal } = userInfo

  // Sélection des données utiles du profil
  const userProfile = {
    age: profile?.age ?? null,
    weight: profile?.weight ?? null,
    weeklyGoal: weeklyGoal ?? null,
  }

  // Vérification du tableau des activités
  const sessions = Array.isArray(userActivity)
    ? userActivity
    : []

  // Formatage des dernières courses et calcul des allures
  const recentRuns = sessions
    .filter((session) => typeof session?.date === 'string')
    .map((session) => ({
      date: session.date,
      distance: session.distance ?? null,
      duration: session.duration ?? null,
      pace: calculatePace(
        session.distance,
        session.duration
      ),
      averageHeartRate:
        session.heartRate?.average ?? null,
    }))

  // Calcul des statistiques des dernières courses
  const recentStats = calculateRunningStats(recentRuns)

  // Construction du contexte sportif
  return {
    profile: userProfile,
    recentStats,
    recentRuns,
    weeklyStats,
  }
}