// Détermination du lundi et du dimanche d'une semaine calendaire
export default function getCalendarWeek(
  weekOffset = 0,
  referenceDate = new Date()
) {
  // Copie de la date pour préserver la date d'origine
  const start = new Date(referenceDate)

  // Nombre de jours écoulés depuis le lundi
  const daysSinceMonday = (start.getDay() + 6) % 7

  // Détermination du lundi
  start.setDate(
    start.getDate() - daysSinceMonday + weekOffset * 7
  )

  // Détermination du dimanche
  const end = new Date(start)

  end.setDate(end.getDate() + 6)

  return { start, end }
}