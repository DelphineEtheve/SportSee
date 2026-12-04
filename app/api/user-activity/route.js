import getUserActivity, { UserActivityError } from '@/lib/getUserActivity'

const datePattern = /^\d{4}-\d{2}-\d{2}$/

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const startWeek = searchParams.get('startWeek')
  const endWeek = searchParams.get('endWeek')

  if (
    !startWeek ||
    !endWeek ||
    !datePattern.test(startWeek) ||
    !datePattern.test(endWeek)
  ) {
    return Response.json(
      { message: 'Dates de période invalides.' },
      { status: 400 },
    )
  }

  try {
    const sessions = await getUserActivity(startWeek, endWeek)
    return Response.json(sessions, {
        headers: { 'Cache-Control': 'no-store' },
    })
} catch (error) {
    if (error instanceof UserActivityError) {
    return Response.json(
      { message: error.message },
      { status: error.status },
    )
  }

  throw error
}
}