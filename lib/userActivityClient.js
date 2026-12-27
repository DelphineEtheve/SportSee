export class UserActivityRequestError extends Error {
  constructor(status) {
    super(`Échec du chargement des séances (${status}).`)
    this.name = 'UserActivityRequestError'
    this.status = status
  }
}

export default async function fetchUserActivity(
  startWeek,
  endWeek,
  { signal } = {},
) {
  const params = new URLSearchParams({ startWeek, endWeek })
  const response = await fetch(`/api/user-activity?${params}`, {
    cache: 'no-store',
    signal,
  })
  
  if (response.status === 401 || response.status === 403) {
    throw new UserActivityRequestError(response.status)
  }

  if (!response.ok) {
    throw new Error(`Échec du chargement des séances (${response.status}).`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('La réponse des séances n’est pas une liste.')
  }
  console.log("Les activités utilisateur sont :" ,data )
  return data
}