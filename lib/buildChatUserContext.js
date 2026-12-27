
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

  // Sélection des dix dernières courses
  const recentRuns = sessions
    .filter((session) => typeof session?.date === 'string')
    .map((session) => ({
        date: session.date,
        distance: session.distance ?? null,
        duration: session.duration ?? null,
        averageHeartRate: session.heartRate?.average ?? null,
    }))

  // Retour du contexte sportif de l'utilisateur
  return {
    profile: userProfile,
    statistics: globalStatistics,
    recentRuns,
  }
}