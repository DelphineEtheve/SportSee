import assert from 'node:assert/strict'
import buildChatUserContext from '../lib/buildChatUserContext.js'

// ======================================================
// DONNÉES DE TEST
// ======================================================

const userInfo = {
  profile: {
    firstName: 'Sophie',
    lastName: 'Martin',
    age: 32,
    weight: 60,
    height: 165,
    profilePicture: 'http://localhost:8000/images/sophie.jpg',
  },

  weeklyGoal: 2,

  statistics: {
    totalDistance: '2250.2',
    totalSessions: 348,
    totalDuration: 14625,
  },
}

// Courses classées de la plus récente à la plus ancienne
const userActivity = [
  {
    date: '2026-11-30',
    distance: 5.2,
    duration: 34,
    heartRate: { average: 164 },
  },
  {
    date: '2026-11-25',
    distance: 6,
    duration: 38,
  },
  {
    date: '2026-11-20',
    distance: 8,
    duration: 48,
    heartRate: { average: 155 },
  },
]

// Statistiques hebdomadaires fictives
const weeklyStats = {
  weeksCount: 2,
  weeks: [
    {
      start: '2026-11-16',
      end: '2026-11-22',
      runsCount: 1,
      totalDistance: 8,
    },
    {
      start: '2026-11-23',
      end: '2026-11-29',
      runsCount: 1,
      totalDistance: 6,
    },
  ],
  averageWeeklyDistance: 7,
  averageWeeklyRuns: 1,
}

// Construction du contexte sportif
const context = buildChatUserContext(
  userInfo,
  userActivity,
  weeklyStats
)

// ======================================================
// TEST 1 - SÉLECTION DES DONNÉES DU PROFIL
// ======================================================

assert.deepEqual(context.profile, {
  age: 32,
  weight: 60,
  weeklyGoal: 2,
})

console.log('✅ Test 1 - Sélection des données du profil')

// ======================================================
// TEST 2 - CONFIDENTIALITÉ DES DONNÉES PERSONNELLES
// ======================================================

const serializedContext = JSON.stringify(context)

assert.equal(serializedContext.includes('Sophie'), false)
assert.equal(serializedContext.includes('Martin'), false)
assert.equal(serializedContext.includes('profilePicture'), false)
assert.equal(serializedContext.includes('sophie.jpg'), false)
assert.equal(serializedContext.includes('height'), false)

console.log('✅ Test 2 - Exclusion des données personnelles inutiles')

// ======================================================
// TEST 3 - EXCLUSION DES STATISTIQUES GLOBALES
// ======================================================

assert.equal('statistics' in context, false)
assert.equal(serializedContext.includes('2250.2'), false)
assert.equal(serializedContext.includes('totalSessions'), false)

console.log('✅ Test 3 - Exclusion des statistiques globales')

// ======================================================
// TEST 4 - CONSTRUCTION DES COURSES RÉCENTES
// ======================================================

assert.equal(context.recentRuns.length, 3)

assert.deepEqual(context.recentRuns[0], {
  date: '2026-11-30',
  distance: 5.2,
  duration: 34,
  pace: '6:32',
  averageHeartRate: 164,
})

console.log('✅ Test 4 - Construction des courses récentes')

// ======================================================
// TEST 5 - GESTION DES DONNÉES MANQUANTES
// ======================================================

assert.equal(
  context.recentRuns[1].averageHeartRate,
  null
)

console.log('✅ Test 5 - Gestion des données manquantes')

// ======================================================
// TEST 6 - INTÉGRATION DES STATISTIQUES DES COURSES
// ======================================================

assert.equal(context.recentStats.runsCount, 3)
assert.equal(context.recentStats.totalDistance, 19.2)
assert.equal(context.recentStats.totalDuration, 120)
assert.equal(context.recentStats.averageDistance, 6.4)
assert.equal(context.recentStats.averageDuration, 40)
assert.equal(context.recentStats.averagePace, '6:15')
assert.equal(context.recentStats.longestDistance, 8)

console.log('✅ Test 6 - Statistiques des courses récentes')

// ======================================================
// TEST 7 - INTÉGRATION DES STATISTIQUES HEBDOMADAIRES
// ======================================================

assert.equal(context.weeklyStats.weeksCount, 2)
assert.equal(context.weeklyStats.averageWeeklyDistance, 7)
assert.equal(context.weeklyStats.averageWeeklyRuns, 1)
assert.equal(context.weeklyStats.weeksAtGoal, 0)
assert.equal(context.weeklyStats.weeksWithoutRuns, 0)

console.log('✅ Test 7 - Statistiques hebdomadaires')

// ======================================================
// TEST 8 - UTILISATEUR SANS ACTIVITÉ
// ======================================================

const emptyContext = buildChatUserContext(
  userInfo,
  []
)

assert.equal(emptyContext.recentRuns.length, 0)
assert.equal(emptyContext.recentStats.runsCount, 0)
assert.equal(emptyContext.recentStats.totalDistance, 0)
assert.equal(emptyContext.recentStats.averagePace, null)
assert.equal(emptyContext.weeklyStats, null)

console.log('✅ Test 8 - Utilisateur sans activité')

// ======================================================
// FIN DES TESTS
// ======================================================

console.log(
  '\n🎉 Tous les tests du contexte sportif sont validés !'
)