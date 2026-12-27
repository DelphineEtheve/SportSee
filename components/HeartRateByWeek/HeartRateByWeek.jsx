'use client'

import { useContext } from 'react'
import { ActivityPeriodContext } from '@/context/ActivityPeriodContext'
import { periodDateFormatter, toDateKey } from '@/lib/dateUtils'
import getCalendarWeek from '@/lib/getCalendarWeek'
import useUserActivity from '@/hooks/useUserActivity'
import HeartRateChart from '@/components/HeartRateChart/HeartRateChart'
import styles from './HeartRateByWeek.module.css'


export default function HeartRateByWeek() {
  const { weekOffset, setWeekOffset } = useContext(ActivityPeriodContext)
  const { start, end } = getCalendarWeek(weekOffset)
  const startWeek = toDateKey(start)
  const endWeek = toDateKey(end)

  const { sessions, loadError, isLoading } = useUserActivity(
  startWeek,
  endWeek,
  )

  
 const sessionsInWeek = sessions.filter(
  (session) => session.date >= startWeek && session.date <= endWeek,
)

const averageHeartRate =
  sessionsInWeek.length > 0
    ? sessionsInWeek.reduce(
        (total, session) => total + session.heartRate.average,
        0,
      ) / sessionsInWeek.length
    : null

const sessionsByDate = new Map(
  sessionsInWeek.map((session) => [session.date, session]),
)

const heartRateData = Array.from({ length: 7 }, (_, dayOffset) => {
  const day = new Date(start)
  day.setDate(start.getDate() + dayOffset)

  const date = toDateKey(day)
  const session = sessionsByDate.get(date)

  return {
    date,
    heartMinRate: session?.heartRate.min ?? null,
    heartMaxRate: session?.heartRate.max ?? null,
    heartAverageRate: session?.heartRate.average ?? null,
  }
})

  return (
  <>
    <div className={styles.chartHeader}>
      <div className={styles.chartHeading}>
        <p className={styles.average}>
          {averageHeartRate === null ? '—' : `${averageHeartRate.toFixed(0)} BPM`}
        </p>
        <h3 className={styles.subtitle}>Fréquence cardiaque moyenne </h3>
      </div>

      <div className={styles.periodSelector}>
        <button 
          className={styles.periodArrow}
          type="button"
          aria-label="Semaine précédente"
          onClick={() => setWeekOffset((offset) => offset - 1)}
        >
         <span className={styles.chevron} aria-hidden="true">‹</span>
       </button>

        <span>
          {periodDateFormatter.format(new Date(startWeek))}
          {' – '}
          {periodDateFormatter.format(new Date(endWeek))}
        </span>

        <button
          className={styles.periodArrow}
         type="button"
          aria-label="Semaine suivante"
          disabled={weekOffset >= 0}
          onClick={() => setWeekOffset((offset) => offset + 1)}
        >
         <span className={styles.chevron} aria-hidden="true">›</span>
        </button>
      </div>   
    </div>
    

  {loadError ? (
  <p role="alert">{loadError}</p>
) : (
  <>
    {isLoading && (
      <p role="status">Chargement des performances…</p>
    )}

    {!isLoading && !loadError && sessionsInWeek.length === 0 && (
      <p>Aucune séance pour cette semaine.</p>
    )}

    <HeartRateChart data={heartRateData} />
  </>
)}
  </>
  )
}