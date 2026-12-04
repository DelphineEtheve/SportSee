export default function getCalendarWeek(weekOffset = 0) {
  const start = new Date()
  const daysSinceMonday = (start.getDay() + 6) % 7

  start.setDate(start.getDate() - daysSinceMonday + weekOffset * 7)

  const end = new Date(start)
  end.setDate(end.getDate() + 6)

  return { start, end }
}