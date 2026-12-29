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
    recentStats,
    recentRuns,
  } = context

  // Formatage de l'objectif hebdomadaire
  const weeklyGoalLabel =
    Number.isInteger(profile.weeklyGoal)
      ? `${profile.weeklyGoal} ${
          profile.weeklyGoal > 1 ? 'séances' : 'séance'
        } par semaine`
      : 'Non disponible'

  // Formatage du profil utilisateur
  const profileContext = `
PROFIL UTILISATEUR
Âge : ${formatValue(profile.age, ' ans')}
Poids : ${formatValue(profile.weight, ' kg')}
Objectif : ${weeklyGoalLabel}
`.trim()

  // Cas d'un utilisateur sans course disponible
  if (recentRuns.length === 0) {
    return [
      profileContext,
      'Aucune course disponible dans les données récupérées.',
    ].join('\n\n')
  }

  // Détermination de la période couverte
  const mostRecentDate = recentRuns[0].date
  const oldestDate = recentRuns[recentRuns.length - 1].date

  // Périmètre des données disponibles
  const historyCoverage = `
PÉRIMÈTRE DES DONNÉES
Seules les ${recentRuns.length} dernières courses disponibles sont fournies.
Période couverte : du ${oldestDate} au ${mostRecentDate}.
L'historique complet depuis l'inscription est indisponible.
Les records historiques ne peuvent pas être déterminés.
`.trim()

  // Statistiques des courses disponibles
  const recentContext = `
SYNTHÈSE DES COURSES DISPONIBLES
Nombre de courses : ${recentStats.runsCount}
Distance cumulée : ${formatValue(recentStats.totalDistance, ' km')}
Distance moyenne : ${formatValue(recentStats.averageDistance, ' km')}
Durée cumulée : ${formatValue(recentStats.totalDuration, ' min')}
Durée moyenne : ${formatValue(recentStats.averageDuration, ' min')}
Allure moyenne globale : ${formatValue(recentStats.averagePace, ' min/km')}
Distance maximale sur cette période : ${formatValue(recentStats.longestDistance, ' km')}
`.trim()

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

  // Détail des séances
  const runsContext = `
COURSES DE LA PLUS RÉCENTE À LA PLUS ANCIENNE
ND = donnée non disponible
Date | km | min | allure (min/km) | BPM moyen
${formattedRuns}
`.trim()

  return [
    profileContext,
    historyCoverage,
    recentContext,
    runsContext,
  ].join('\n\n')
}