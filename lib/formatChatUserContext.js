// Formatage des valeurs et gestion des données absentes
function formatValue(value, unit = '') {
  if (value === null || value === undefined) {
    return 'Non disponible'
  }

  return `${value}${unit}`
}

// Formatage des statistiques hebdomadaires
function formatWeeklyStats(weeklyStats) {
  // Statistiques indisponibles
  if (!weeklyStats) {
    return 'Statistiques hebdomadaires indisponibles.'
  }

  // Utilisateur récemment inscrit
  if (weeklyStats.weeksCount === 0) {
    return `STATISTIQUES HEBDOMADAIRES
Aucune semaine complète depuis l'inscription.`
  }

  // Formatage des semaines complètes
  const formattedWeeks = weeklyStats.weeks
    .map((week) =>
      [
        week.start,
        week.end,
        week.runsCount,
        week.totalDistance ?? 'ND',
      ].join(' | ')
    )
    .join('\n')

  // Nombre de semaines avec objectif atteint ou dépassé
  const goalAchievement =
    weeklyStats.weeksAtGoal == null
      ? 'Non disponible'
      : `${weeklyStats.weeksAtGoal} sur ${weeklyStats.weeksCount}`

  return `
STATISTIQUES HEBDOMADAIRES OBSERVÉES
${weeklyStats.weeksCount} semaine(s) complète(s), du lundi au dimanche.
Semaine en cours exclue.
Début | Fin | Séances | Distance (km)
${formattedWeeks}
Distance hebdomadaire moyenne : ${formatValue(
    weeklyStats.averageWeeklyDistance,
    ' km'
  )}
Fréquence hebdomadaire moyenne : ${formatValue(
    weeklyStats.averageWeeklyRuns,
    ' séances'
  )}
Semaines atteignant ou dépassant l'objectif actuel : ${goalAchievement}
Semaines sans course enregistrée : ${weeklyStats.weeksWithoutRuns}
`.trim()
}

// Construction du contexte sportif destiné à l'IA
export default function formatChatUserContext(context) {
  const {
    profile,
    recentStats,
    recentRuns,
    weeklyStats,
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
Objectif hebdomadaire déclaré : ${weeklyGoalLabel}
`.trim()

  // Formatage des statistiques hebdomadaires
  const weeklyContext = formatWeeklyStats(weeklyStats)

  // Cas d'un utilisateur sans course disponible
if (recentRuns.length === 0) {
  return [
    profileContext,
    weeklyContext,
    'Aucune course disponible dans les données récupérées.',
  ].join('\n\n')
}

  // Détermination de la période couverte
  const mostRecentDate = recentRuns[0].date
  const oldestDate = recentRuns[recentRuns.length - 1].date

  // Périmètre des courses détaillées
  const historyCoverage = `
  PÉRIMÈTRE DES COURSES DÉTAILLÉES
  Les ${recentRuns.length} dernières courses disponibles.
  Période : du ${oldestDate} au ${mostRecentDate}.
  Cette sélection peut couvrir des semaines incomplètes.
  Les statistiques hebdomadaires sont calculées séparément.
  Historique complet et records depuis l'inscription indisponibles.
  `.trim()

  // Statistiques des courses disponibles
  const recentContext = `
  SYNTHÈSE DES ${recentRuns.length} DERNIÈRES COURSES
  Nombre de courses : ${recentStats.runsCount}
  Distance totale des courses fournies : ${formatValue(recentStats.totalDistance, ' km')}
  Distance moyenne par course : ${formatValue(recentStats.averageDistance, ' km')}
  Durée totale des courses fournies : ${formatValue(recentStats.totalDuration, ' min')}
  Durée moyenne par course : ${formatValue(recentStats.averageDuration, ' min')}
  Allure moyenne globale : ${formatValue(recentStats.averagePace, ' min/km')}
  Course la plus longue de la sélection : ${formatValue(recentStats.longestDistance, ' km')}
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
  Date | Distance (km) | Durée (min) | Allure moyenne (min/km) | FC moyenne (bpm)
  ${formattedRuns}
  `.trim()

  return [
    profileContext,
    weeklyContext,
    historyCoverage,
    recentContext,
    runsContext,
  ].join('\n\n')
}