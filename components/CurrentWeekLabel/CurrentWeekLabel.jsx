'use client'


import getCalendarWeek from '@/lib/getCalendarWeek'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})



export default function CurrentWeekLabel({ className }) {
    
 const week = getCalendarWeek()
 

  return (
    <p className={className}>
      Du {dateFormatter.format(week.start)} au {dateFormatter.format(week.end)}
    </p>
  )
}