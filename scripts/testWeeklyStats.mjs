import assert from 'node:assert/strict'

import calculateWeeklyStats, {
  summarizeWeeklyGoal,
} from '../lib/calculateWeeklyStats.js'

import getCalendarWeek from '../lib/getCalendarWeek.js'
import { toDateKey } from '../lib/dateUtils.js'

// ======================================================
// DONNÉES DE TEST
// ======================================================

// Mardi 29 décembre 2026 à midi, heure locale
const referenceDate = new Date(2026, 11, 29, 12)

// Date d'inscription fictive
const createdAt = '2025-01-01'

// Activités d'Emma complétées par une course fictive
// le 30 novembre afin de vérifier la prise en compte
// des séances antérieures aux dix dernières courses.

const sessions = [
  { date: '2026-11-30', distance: 6, duration: 36 },
  { date: '2026-12-02', distance: 7.1, duration: 43 },
  { date: '2026-12-05', distance: 6.3, duration: 38 },
  { date: '2026-12-08', distance: 5.6, duration: 34 },
  { date: '2026-12-11', distance: 6.8, duration: 40 },
  { date: '2026-12-14', distance: 5.3, duration: 31 },
  { date: '2026-12-17', distance: 7.2, duration: 44 },
  { date: '2026-12-20', distance: 6.1, duration: 36 },
  { date: '2026-12-23', distance: 5.8, duration: 34 },
  { date: '2026-12-26', distance: 6.7, duration: 40 },
  { date: '2026-12-29', distance: 5.5, duration: 32 },
]

const stats = calculateWeeklyStats(
  sessions,
  createdAt,
  referenceDate
)

// ======================================================
// TEST 1 - DÉTERMINATION DE LA DERNIÈRE SEMAINE COMPLÈTE
// ======================================================

const lastWeek = getCalendarWeek(-1, referenceDate)

assert.equal(
  toDateKey(lastWeek.start),
  '2026-12-21'
)

assert.equal(
  toDateKey(lastWeek.end),
  '2026-12-27'
)

console.log(
  '✅ Test 1 - Dernière semaine complète'
)

// ======================================================
// TEST 2 - SÉLECTION DES QUATRE SEMAINES COMPLÈTES
// ======================================================

assert.equal(stats.weeksCount, 4)

assert.deepEqual(
  stats.weeks.map(({ start, end }) => ({ start, end })),
  [
    { start: '2026-11-30', end: '2026-12-06' },
    { start: '2026-12-07', end: '2026-12-13' },
    { start: '2026-12-14', end: '2026-12-20' },
    { start: '2026-12-21', end: '2026-12-27' },
  ]
)

console.log(
  '✅ Test 2 - Sélection des quatre semaines complètes'
)

// ======================================================
// TEST 3 - RÉPARTITION DES COURSES PAR SEMAINE
// ======================================================

assert.deepEqual(
  stats.weeks.map((week) => week.runsCount),
  [3, 2, 3, 2]
)

assert.deepEqual(
  stats.weeks.map((week) => week.totalDistance),
  [19.4, 12.4, 18.6, 12.5]
)

console.log(
  '✅ Test 3 - Répartition des courses par semaine'
)

// ======================================================
// TEST 4 - CALCUL DES MOYENNES HEBDOMADAIRES
// ======================================================

assert.equal(stats.averageWeeklyDistance, 15.73)

assert.equal(stats.averageWeeklyRuns, 2.5)

console.log(
  '✅ Test 4 - Moyennes hebdomadaires'
)

// ======================================================
// TEST 5 - EXCLUSION DE LA SEMAINE EN COURS
// ======================================================

const sessionsWithCurrentWeek = [
  ...sessions,
  { date: '2026-12-28', distance: 20, duration: 120 },
]

const statsWithCurrentWeek = calculateWeeklyStats(
  sessionsWithCurrentWeek,
  createdAt,
  referenceDate
)

assert.deepEqual(statsWithCurrentWeek, stats)

console.log(
  '✅ Test 5 - Exclusion de la semaine en cours'
)

// ======================================================
// TEST 6 - SEMAINE SANS ACTIVITÉ
// ======================================================

const sessionsWithEmptyWeek = sessions.filter(
  (session) =>
    session.date < '2026-12-07' ||
    session.date > '2026-12-13'
)

const statsWithEmptyWeek = calculateWeeklyStats(
  sessionsWithEmptyWeek,
  createdAt,
  referenceDate
)

assert.equal(statsWithEmptyWeek.weeksCount, 4)

assert.equal(statsWithEmptyWeek.weeks[1].runsCount, 0)

assert.equal(statsWithEmptyWeek.weeks[1].totalDistance, 0)

assert.equal(statsWithEmptyWeek.averageWeeklyRuns, 2)

assert.equal(
  statsWithEmptyWeek.averageWeeklyDistance,
  12.63
)

console.log(
  '✅ Test 6 - Prise en compte des semaines sans activité'
)

// ======================================================
// TEST 7 - UTILISATEUR SANS AUCUNE ACTIVITÉ
// ======================================================

const statsWithoutRuns = calculateWeeklyStats(
  [],
  createdAt,
  referenceDate
)

assert.equal(statsWithoutRuns.weeksCount, 4)

assert.equal(statsWithoutRuns.averageWeeklyDistance, 0)

assert.equal(statsWithoutRuns.averageWeeklyRuns, 0)

assert.ok(
  statsWithoutRuns.weeks.every(
    (week) =>
      week.runsCount === 0 &&
      week.totalDistance === 0
  )
)

console.log(
  '✅ Test 7 - Utilisateur sans activité'
)

// ======================================================
// TEST 8 - INSCRIPTION RÉCENTE EN MILIEU DE SEMAINE
// ======================================================

// Inscription le mercredi 9 décembre 2026

const recentUserStats = calculateWeeklyStats(
  sessions,
  '2026-12-09',
  referenceDate
)

assert.equal(recentUserStats.weeksCount, 2)

assert.equal(
  recentUserStats.weeks[0].start,
  '2026-12-14'
)

assert.equal(
  recentUserStats.weeks[1].end,
  '2026-12-27'
)

assert.equal(recentUserStats.averageWeeklyRuns, 2.5)

assert.equal(
  recentUserStats.averageWeeklyDistance,
  15.55
)

console.log(
  '✅ Test 8 - Inscription en milieu de semaine'
)

// ======================================================
// TEST 9 - AUCUNE SEMAINE COMPLÈTE DEPUIS L'INSCRIPTION
// ======================================================

const newUserStats = calculateWeeklyStats(
  [],
  '2026-12-28',
  referenceDate
)

assert.deepEqual(newUserStats, {
  weeksCount: 0,
  weeks: [],
  averageWeeklyDistance: null,
  averageWeeklyRuns: null,
})

console.log(
  '✅ Test 9 - Aucune semaine complète disponible'
)

// ======================================================
// TEST 10 - DISTANCE MANQUANTE
// ======================================================

const sessionsWithInvalidDistance = [
  {
    date: '2026-12-21',
    distance: null,
    duration: 30,
  },
]

const invalidDistanceStats = calculateWeeklyStats(
  sessionsWithInvalidDistance,
  createdAt,
  referenceDate
)

assert.equal(
  invalidDistanceStats.weeks[3].totalDistance,
  null
)

assert.equal(
  invalidDistanceStats.weeks[3].runsCount,
  1
)

assert.equal(
  invalidDistanceStats.averageWeeklyDistance,
  null
)

assert.equal(
  invalidDistanceStats.averageWeeklyRuns,
  0.25
)

console.log(
  '✅ Test 10 - Gestion des distances manquantes'
)

// ======================================================
// TEST 11 - DONNÉES D'ENTRÉE INVALIDES
// ======================================================

// Tableau d'activités invalide
assert.throws(
  () => calculateWeeklyStats(
    null,
    createdAt,
    referenceDate
  ),
  TypeError
)

// Date d'inscription invalide
assert.throws(
  () => calculateWeeklyStats(
    [],
    'date-invalide',
    referenceDate
  ),
  /Date d'inscription/
)

// Date d'inscription future
assert.throws(
  () => calculateWeeklyStats(
    [],
    '2027-01-01',
    referenceDate
  ),
  /Date d'inscription/
)

// Date de référence invalide
assert.throws(
  () => calculateWeeklyStats(
    [],
    createdAt,
    new Date('date-invalide')
  ),
  /Date de référence/
)

console.log(
  '✅ Test 11 - Gestion des données invalides'
)

// ======================================================
// TEST 12 - CHANGEMENT D'ANNÉE
// ======================================================

// Lundi 4 janvier 2027

const januaryDate = new Date(2027, 0, 4, 12)

const januaryStats = calculateWeeklyStats(
  sessions,
  createdAt,
  januaryDate
)

assert.equal(
  januaryStats.weeks[3].start,
  '2026-12-28'
)

assert.equal(
  januaryStats.weeks[3].end,
  '2027-01-03'
)

assert.equal(
  januaryStats.weeks[3].runsCount,
  1
)

assert.equal(
  januaryStats.weeks[3].totalDistance,
  5.5
)

console.log(
  "✅ Test 12 - Gestion du changement d'année"
)

// ======================================================
// TEST 13 - OBJECTIF HEBDOMADAIRE DE SOPHIE
// ======================================================

const sophieWeeks = [
  { runsCount: 1 },
  { runsCount: 3 },
  { runsCount: 0 },
  { runsCount: 0 },
]

const sophieGoalStats = summarizeWeeklyGoal(
  sophieWeeks,
  2
)

assert.deepEqual(sophieGoalStats, {
  weeksAtGoal: 1,
  weeksWithoutRuns: 2,
})

console.log(
  '✅ Test 13 - Objectif hebdomadaire de Sophie'
)

// ======================================================
// TEST 14 - OBJECTIF HEBDOMADAIRE D'EMMA
// ======================================================

const emmaWeeks = [
  { runsCount: 2 },
  { runsCount: 2 },
  { runsCount: 3 },
  { runsCount: 2 },
]

const emmaGoalStats = summarizeWeeklyGoal(
  emmaWeeks,
  3
)

assert.deepEqual(emmaGoalStats, {
  weeksAtGoal: 1,
  weeksWithoutRuns: 0,
})

console.log(
  "✅ Test 14 - Objectif hebdomadaire d'Emma"
)

// ======================================================
// TEST 15 - OBJECTIF NON RENSEIGNÉ
// ======================================================

const missingGoalStats = summarizeWeeklyGoal(
  sophieWeeks,
  null
)

assert.deepEqual(missingGoalStats, {
  weeksAtGoal: null,
  weeksWithoutRuns: 2,
})

console.log(
  '✅ Test 15 - Objectif non renseigné'
)

// ======================================================
// TEST 16 - AUCUNE SEMAINE DISPONIBLE
// ======================================================

const unavailableWeeksStats = summarizeWeeklyGoal(
  [],
  2
)

assert.deepEqual(unavailableWeeksStats, {
  weeksAtGoal: null,
  weeksWithoutRuns: 0,
})

console.log(
  '✅ Test 16 - Aucune semaine disponible'
)

// ======================================================
// TEST 17 - OBJECTIF ATTEINT OU DÉPASSÉ
// ======================================================

const successfulWeeks = [
  { runsCount: 2 },
  { runsCount: 3 },
  { runsCount: 4 },
  { runsCount: 2 },
]

const successfulGoalStats = summarizeWeeklyGoal(
  successfulWeeks,
  2
)

assert.deepEqual(successfulGoalStats, {
  weeksAtGoal: 4,
  weeksWithoutRuns: 0,
})

console.log(
  '✅ Test 17 - Objectif atteint ou dépassé'
)

// ======================================================
// AFFICHAGE DES RÉSULTATS
// ======================================================

console.log('\nStatistiques hebdomadaires obtenues :')

console.table(stats.weeks)

console.log(
  'Distance hebdomadaire moyenne :',
  stats.averageWeeklyDistance,
  'km'
)

console.log(
  'Nombre moyen de séances par semaine :',
  stats.averageWeeklyRuns
)

console.log(
  '\n🎉 Tous les tests sont validés !'
)