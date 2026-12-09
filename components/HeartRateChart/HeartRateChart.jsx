'use client'

import { Line, Bar, ComposedChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import styles from './HeartRateChart.module.css'

export default function HeartRateChart({ data }) {

  const totalHeartRate = data.reduce((total, session) => {
    return total + session.heartAverageRate
  }, 0)

  const averageHeartRate = totalHeartRate / data.length 

  const dayLabels = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']

  function formatDayLabel(date) {
    const dayIndex = new Date(date).getUTCDay()
    return dayLabels[dayIndex]
  }
  
  return (
    <section>
      
     

      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data} margin={{ top: 12, bottom: 0 }}>
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDayLabel}
            height={32}
            tickLine={false}
            tickMargin={10} />
          <YAxis 
            unit=" "
            tickLine={false} />
          <Bar 
            dataKey="heartMinRate" 
            fill="#ffbdb2"
            barSize={16}
            radius={8} 
          />
          <Bar 
            dataKey="heartMaxRate" 
            fill="#ff2d0a" 
            barSize={16}
            radius={8}
          />
          <Line 
            dataKey="heartAverageRate" 
            stroke="#1735ff" 
            strokeWidth={2}
            dot 
            connectNulls
          />
        </ComposedChart>

      </ResponsiveContainer>
      
      <div className={styles.legend}>    
          <span className={styles.legendBarMin} aria-hidden="true" />
            BPM Min
          <span className={styles.legendBarMax} aria-hidden="true" />
            BPM Max
          <span className={styles.legendLine} aria-hidden="true" /> 
            BPM Moyenne 
      </div>
    </section>
  )
}