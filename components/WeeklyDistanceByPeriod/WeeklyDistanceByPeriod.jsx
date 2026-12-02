'use client'

import { useState } from 'react'
import WeeklyDistanceChart from '@/components/WeeklyDistanceChart/WeeklyDistanceChart'
import styles from './WeeklyDistanceByPeriod.module.css'

const periodDateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

export default function WeeklyDistanceByPeriod   ({ weeks, sessions }) {
  const [weekOffset, setWeekOffset] = useState(0)
  const lastWeekIndex = weeks.length - 1 + weekOffset
  const visibleWeeks = weeks.slice(lastWeekIndex - 3, lastWeekIndex + 1)
    console.log({ weekOffset, lastWeekIndex, visibleWeeks })
 
  const weeklyDistanceData = visibleWeeks.map(({ start, end }, index) => {
  const weeklySessions = sessions.filter(
    (session) => session.date >= start && session.date <= end,
  )

  const distance = weeklySessions.reduce(
    (total, session) => total + session.distance,
    0,
  )

  return { week: `S${index + 1}`, distance }
})
  const totalDistance = weeklyDistanceData.reduce((total, week) => {
        return total + week.distance
  }, 0)
  const averageDistance = totalDistance / weeklyDistanceData.length

    //if (!visibleWeeks.length) {
  //  return <p>Il n'y a pas de données pour cette période.</p>
  //}

    return (
  <>
    {/* En-tête du graphique avec la distance moyenne */}
    <div className={styles.chartHeader}>
        {/* Affichage de la distance moyenne sur les 4 semaines visibles */}
        <p className={styles.average}>
          {averageDistance.toLocaleString('fr-FR', {
            maximumFractionDigits: 2,
          })} km en moyenne
        </p>
        
      
      {/*Affichage des boutons de navigation pour changer la période*/}
      <div className={styles.periodSelector}>
        <button
          className={styles.periodArrow}
          type="button"
          aria-label="Semaine précédente"
          disabled={lastWeekIndex ===3}
          onClick={() => setWeekOffset((offset) => offset - 1)}
        >
        <span className={styles.chevron} aria-hidden="true">‹</span>
        </button>

        <span>
          {periodDateFormatter.format(new Date(visibleWeeks[0].start))}
          {' – '}
          {periodDateFormatter.format(new Date(visibleWeeks [3].end))}
        </span>

        <button
          className={styles.periodArrow}
          type="button"
          aria-label="Semaine suivante"
          disabled={lastWeekIndex === weeks.length - 1}
          onClick={() => setWeekOffset((offset) => offset + 1)}
        >
        <span className={styles.chevron} aria-hidden="true">›</span>
        </button>
      </div>
      
      {/* Affichage du sous-titre  */}
      <h3 className={styles.subtitle}>Total des kilomètres 4 dernières semaines</h3>
    </div>

  {/*Appel du composant WeeklyDistanceChart pour afficher le graphique avec les données de distance hebdomadaire*/}

  <WeeklyDistanceChart data={weeklyDistanceData} />
   

  </>
)
}