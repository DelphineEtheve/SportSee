'use client'

import { useEffect, useState } from 'react'
import getCalendarWeek from '@/lib/getCalendarWeek'
import { toDateKey } from '@/lib/dateUtils'
import useUserActivity from '@/hooks/useUserActivity'
import WeeklyRunsChart from './WeeklyRunsChart'

export default function WeeklyRunsByWeek({ initialSessions, goal }) {
  const [week, setWeek] = useState(null)

  useEffect(() => {
    setWeek(getCalendarWeek())
  }, [])

  if (!week) {
    return <p>Calcul des dates…</p>
  }

  return (
    <WeeklyRunsForWeek
      startWeek={toDateKey(week.start)}
      endWeek={toDateKey(week.end)}
      initialSessions={initialSessions}
      goal={goal}
    />
  )
}

function WeeklyRunsForWeek({ startWeek, endWeek, initialSessions, goal }) {
  const { sessions, loadError } = useUserActivity(
    startWeek,
    endWeek,
    initialSessions,
  )

  const completedRuns = sessions.filter(
    (session) => session.date >= startWeek && session.date <= endWeek,
  ).length

  if (loadError) {
    return <p role="alert">{loadError}</p>
  }

  return <WeeklyRunsChart completedRuns={completedRuns} goal={goal} />
}