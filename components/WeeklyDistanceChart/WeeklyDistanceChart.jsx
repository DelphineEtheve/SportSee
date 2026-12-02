'use client'

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Legend } from 'recharts'
import styles from './WeeklyDistanceChart.module.css'

export default function WeeklyDistanceChart({ data }) {
    const totalDistance = data.reduce((total, week) => {
        return total + week.distance
    }, 0)

    const averageDistance = totalDistance / data.length
 
    return (
    <section>
        
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 12, bottom: 0 }}>
          <XAxis 
            dataKey="week" 
            tickMargin={10}
            height={32}
            tickLine={false}
          />

          <YAxis 
            unit=" km" 
            tickCount={4} 
            tickLine={false}/>
          <Bar 
            dataKey="distance" 
            fill="#b4b8ff" 
            barSize={16} 
            radius={8}
            name="Km"
        />
        </BarChart>
      </ResponsiveContainer>
      <p className={styles.legend}>
        <span className={styles.legendDot} aria-hidden="true" />
          Km
      </p>
    </section>
  )
}