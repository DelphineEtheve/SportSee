// Formatage des valeurs et gestion des données absentes
function formatValue(value, unit = '') {
  if (value === null || value === undefined) {
    return 'Non disponible'
  }

  return `${value}${unit}`
}

// Construction du contexte sportif destiné à l'IA
export default function formatChatUserContext(context) {
  const {
    profile,
    statistics,
    recentStats,
    recentRuns,
  } = context

  // Formatage des courses récentes
  const formattedRuns = recentRuns
    .map((run) =>
      [
        run.date,
        run.distance ?? 'ND',
        run.duration ?? 'ND',
        run.pace ?? 'ND',
        run.averageHeartRate ?? 'ND',
      ].join(' | ')
    )
    .join('\n')

  // Formatage du profil utilisateur
  const profileContext = `
    PROFIL UTILISATEUR
    Âge : ${formatValue(profile.age, ' ans')}
    Poids : ${formatValue(profile.weight, ' kg')}
    Objectif hebdomadaire : ${formatValue(profile.weeklyGoal, ' séance(s)')}
    `.trim()

  // Formatage des statistiques globales
  const globalContext = `
    STATISTIQUES GLOBALES
    Distance cumulée : ${formatValue(statistics.totalDistance, ' km')}
    Nombre de séances : ${formatValue(statistics.totalSessions)}
    Durée cumulée : ${formatValue(statistics.totalDuration, ' min')}
    `.trim()

  // Formatage des statistiques des dernières courses
  const recentContext = recentStats.runsCount > 0
    ? `
    SYNTHÈSE DES DERNIÈRES COURSES
    Nombre de courses : ${recentStats.runsCount}
    Distance cumulée : ${formatValue(recentStats.totalDistance, ' km')}
    Distance moyenne : ${formatValue(recentStats.averageDistance, ' km')}
    Durée cumulée : ${formatValue(recentStats.totalDuration, ' min')}
    Durée moyenne : ${formatValue(recentStats.averageDuration, ' min')}
    Allure moyenne globale : ${formatValue(recentStats.averagePace, ' min/km')}
    Sortie la plus longue : ${formatValue(recentStats.longestDistance, ' km')}
    `.trim()
        : 'Aucune course disponible dans les données récupérées.'

  // Formatage du détail des séances
  const runsContext = recentRuns.length > 0
    ? `
    COURSES DE LA PLUS RÉCENTE À LA PLUS ANCIENNE
    ND = donnée non disponible
    Date | km | min | allure (min/km) | BPM moyen
    ${formattedRuns}
    `.trim()
        : ''

  // Assemblage des différentes parties du contexte
  return [
    profileContext,
    globalContext,
    recentContext,
    runsContext,
  ]
    .filter(Boolean)
    .join('\n\n')
}