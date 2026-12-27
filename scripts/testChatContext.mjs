import buildChatUserContext from '../lib/buildChatUserContext.js'

const userInfo = {
  profile: {
    firstName: 'Sophie',
    lastName: 'Martin',
    age: 32,
    weight: 60,
    height: 165,
  },

  weeklyGoal: 2,

  statistics: {
    totalDistance: '2250.2',
    totalSessions: 348,
    totalDuration: 14625,
  },
}

const userActivity = [
  {
    date: '2026-11-20',
    distance: 8,
    duration: 48,
    heartRate: { average: 155 },
  },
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
]

const context = buildChatUserContext(userInfo, userActivity)

console.log('Profil sélectionné')
console.log(context.profile)

console.log('Statistiques générales')
console.log(context.statistics)

console.log('Courses récentes')
console.table(context.recentRuns)