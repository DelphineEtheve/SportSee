import assert from 'node:assert/strict'

import calculateRunningStats, {
  calculatePace,
} from '../lib/calculateRunningStats.js'

// Test 1 : calcul de l'allure d'un semi-marathon
assert.equal(calculatePace(21.0975, 120), '5:41')

console.log('✅ Test 1 - Allure semi-marathon')

// Test 2 : calcul de l'allure de Sophie
assert.equal(calculatePace(5.2, 34), '6:32')

console.log('✅ Test 2 - Allure Sophie')

// Test 3 : vérification du formatage
assert.equal(calculatePace(10, 60), '6:00')

console.log('✅ Test 3 - Formatage des secondes')

// Test 4 : données invalides
assert.equal(calculatePace(0, 60), null)
assert.equal(calculatePace(10, null), null)
assert.equal(calculatePace(-5, 30), null)

console.log('✅ Test 4 - Données invalides')

// Test 5 : utilisateur sans activité
const emptyStats = calculateRunningStats([])

assert.equal(emptyStats.runsCount, 0)
assert.equal(emptyStats.averagePace, null)
assert.equal(emptyStats.averageDistance, null)

console.log('✅ Test 5 - Absence de courses')

// Test 6 : statistiques de plusieurs courses
const runs = [
  { distance: 5, duration: 25 },
  { distance: 10, duration: 60 },
]

const stats = calculateRunningStats(runs)

assert.deepEqual(stats, {
  runsCount: 2,
  totalDistance: 15,
  averageDistance: 7.5,
  totalDuration: 85,
  averageDuration: 42.5,
  averagePace: '5:40',
  longestDistance: 10,
})

console.log('✅ Test 6 - Statistiques des courses')

// Test 7 : données incomplètes
const incompleteRuns = [
  { distance: 5, duration: 30 },
  { distance: 8, duration: null },
]

const incompleteStats = calculateRunningStats(incompleteRuns)

assert.equal(incompleteStats.totalDistance, 13)
assert.equal(incompleteStats.totalDuration, null)
assert.equal(incompleteStats.averagePace, null)

console.log('✅ Test 7 - Données incomplètes')

console.log('🎉 Tous les tests sont validés !')