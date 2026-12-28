import { cookies } from 'next/headers'

export class UserActivityError extends Error {
  constructor(status) {
    super('La session SportSee a expiré.')
    this.name = 'UserActivityError'
    this.status = status
  }
}

export default async function getUserActivity(startWeek, endWeek) {
  // Reprends ici la lecture du cookie et la vérification du token.
  const cookieStore = await cookies()
  const token = cookieStore.get('sportsee_token')?.value

  // Vérification de la présence du cookie
  if (!token) {
    throw new UserActivityError(401)
  }

  const url = new URL('http://localhost:8000/api/user-activity')
    url.searchParams.set('startWeek', startWeek)
    url.searchParams.set('endWeek', endWeek)

  
  
  const response = await fetch(url, {
     headers: {
         Authorization: `Bearer ${token}`,
     },
     cache: 'no-store',
    })
  
    if (response.status === 401 || response.status === 403) {
      throw new UserActivityError(response.status)
    }
  
    if (!response.ok) {
      throw new Error('Impossible de vérifier la session SportSee.')
    }
      const userActivity = await response.json()
      
      return userActivity
      
  }
  // Reprends les vérifications de response.status et response.ok.
  // Renvoie le tableau avec return await response.json().
