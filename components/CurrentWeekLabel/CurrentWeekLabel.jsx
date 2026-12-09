'use client'

import { useEffect, useState } from 'react'
import getCalendarWeek from '@/lib/getCalendarWeek'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

export default function CurrentWeekLabel({ className }) {
  const [week, setWeek] = useState(null)

  useEffect(() => {
    setWeek(getCalendarWeek())
  }, [])

  if (!week) {
    return <p className={className}>Calcul des dates…</p>
  }

  return (
    <p className={className}>
      Du {dateFormatter.format(week.start)} au {dateFormatter.format(week.end)}
    </p>
  )
}