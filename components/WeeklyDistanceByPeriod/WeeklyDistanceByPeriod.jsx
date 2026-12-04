'use client'

import { useState } from 'react'
import WeeklyDistanceChart from '@/components/WeeklyDistanceChart/WeeklyDistanceChart'
import styles from './WeeklyDistanceByPeriod.module.css'
import getCalendarWeek from '@/lib/getCalendarWeek'
import useUserActivity from '@/hooks/useUserActivity'


const periodDateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})
// Fonction utilitaire pour formater une date en clé de date (YYYY-MM-DD)
function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Composant principal pour afficher la distance hebdomadaire sur une période de 4 semaines
export default function WeeklyDistanceByPeriod({ sessions: initialSessions }) {
  const [weekOffset, setWeekOffset] = useState(0)
  

  const visibleWeeks = Array.from({ length: 4 }, (_, index) => {
  const { start, end } = getCalendarWeek(weekOffset - 3 + index)

    return {
    start: toDateKey(start),
    end: toDateKey(end),
    }
  })

  const startWeek = visibleWeeks[0].start
  const endWeek = visibleWeeks[visibleWeeks.length - 1].end

  const { sessions, loadError } = useUserActivity(
    startWeek,
    endWeek,
    initialSessions,
  )

  

 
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
            maximumFractionDigits: 1,
            })} km en moyenne
        </p>
        
      
      {/*Affichage des boutons de navigation pour changer la période*/}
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
          {periodDateFormatter.format(new Date(visibleWeeks[0].start))}
          {' – '}
          {periodDateFormatter.format(new Date(visibleWeeks [3].end))}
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
      
      {/* Affichage du sous-titre  */}
      <h3 className={styles.subtitle}>Total des kilomètres 4 dernières semaines</h3>
        
      {loadError && (
        <div className={styles.errorToast} role="alert">
          <strong>Erreur de chargement</strong>
          <p>{loadError}</p>
        </div>
      )}
    </div>

  {/*Appel du composant WeeklyDistanceChart pour afficher le graphique avec les données de distance hebdomadaire*/}

  <WeeklyDistanceChart data={weeklyDistanceData} />
   

  </>
)
}