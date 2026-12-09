'use client'

import { useEffect, useState } from 'react'
import getCalendarWeek from '@/lib/getCalendarWeek'
import { toDateKey } from '@/lib/dateUtils'
import useUserActivity from '@/hooks/useUserActivity'
import WeeklyRunsChart from './WeeklyRunsChart'

export default function WeeklyActivityByWeek({
  initialSessions,
  goal,
  classNames,
}) {
  const [week, setWeek] = useState(null)

  useEffect(() => {
    setWeek(getCalendarWeek())
  }, [])

  if (!week) {
    return <p>Calcul des dates…</p>
  }

  return (
    <WeeklyActivityForWeek
      startWeek={toDateKey(week.start)}
      endWeek={toDateKey(week.end)}
      initialSessions={initialSessions}
      goal={goal}
      classNames={classNames}
    />
  )
}

function WeeklyActivityForWeek({
  startWeek,
  endWeek,
  initialSessions,
  goal,
  classNames,
}) {
  const { sessions, loadError } = useUserActivity(
    startWeek,
    endWeek,
    initialSessions,
  )

  const weeklySessions = sessions.filter(
    (session) => session.date >= startWeek && session.date <= endWeek,
  )

  const completedRuns = weeklySessions.length
  const weeklyDuration = weeklySessions.reduce(
    (total, session) => total + session.duration,
    0,
  )
  const weeklyDistance = weeklySessions.reduce(
    (total, session) => total + session.distance,
    0,
  )

  if (loadError) {
    return <p role="alert">{loadError}</p>
  }

  return (
    <div className={classNames.container}>
      <div className={classNames.card}>
        <WeeklyRunsChart completedRuns={completedRuns} goal={goal} />
      </div>

      <div className={classNames.stats}>
        <div className={classNames.card}>
          <h3 className={classNames.statTitle}>Durée d&apos;activité</h3>
          <p className={classNames.durationText}>
            <span className={classNames.durationValue}>{weeklyDuration}</span> minutes
          </p>
        </div>

        <div className={classNames.card}>
          <h3 className={classNames.statTitle}>Distance</h3>
          <p className={classNames.distanceText}>
            <span className={classNames.distanceValue}>
              {weeklyDistance.toFixed(1)}
            </span>{' '}
            kilomètres
          </p>
        </div>
      </div>
    </div>
  )
}