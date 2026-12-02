'use client'

import { Pie, PieChart, ResponsiveContainer } from 'recharts'
import styles from './WeeklyRunsChart.module.css'

export default function WeeklyRunsChart({ completedRuns, goal }) {
  const remainingRuns = Math.max(0, goal - completedRuns)

  const data = [
    { name: 'Réalisées', value: completedRuns, fill: '#1018ef' },
    { name: 'Restantes', value: remainingRuns, fill: '#b4b8ff' },
  ]

  return (
    <section>
      
      <p className={styles.runsDescription}><span className={styles.completedRuns}> x{completedRuns}</span>  sur un objectif de {goal}</p>
      <p className={styles.runsSubTitle}> Courses hebdomadaires réalisées</p>
      
      <div className={styles.chartWithLabels}>
        <p className={`${styles.legendItem} ${styles.completedLabel}`}>
          <span
            className={styles.legendDot}
            style={{ backgroundColor: data[0].fill }}
            aria-hidden="true"
          />
          {completedRuns} réalisées
        </p>

        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie 
              data={data} 
              dataKey="value" 
              innerRadius="40%" 
              outerRadius="80%"  
              startAngle={180}
              endAngle={540} />
          </PieChart>
       </ResponsiveContainer>

        <p className={`${styles.legendItem} ${styles.remainingLabel}`}>
          <span
            className={styles.legendDot}
            style={{ backgroundColor: data[1].fill }}
            aria-hidden="true"
          />
          {remainingRuns} restantes
        </p>
      </div>
    </section>
  )
}