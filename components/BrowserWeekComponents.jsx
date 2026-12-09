'use client'

import dynamic from 'next/dynamic'

const WeekLoading = () => <p>Calcul des dates…</p>

export const CurrentWeekLabel = dynamic(
  () => import('@/components/CurrentWeekLabel/CurrentWeekLabel'),
  { ssr: false, loading: WeekLoading },
)

export const WeeklyActivityByWeek = dynamic(
  () => import('@/components/WeeklyRunsChart/WeeklyActivityByWeek'),
  { ssr: false, loading: WeekLoading },
)