import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Erreur personnalisée liée à l'authentification SportSee
export class UserInfoError extends Error {
  constructor(status) {
    super(
      status === 401
        ? 'La session SportSee est absente ou expirée.'
        : 'Accès aux données utilisateur refusé.'
    )

    this.name = 'UserInfoError'
    this.status = status
  }
}

// Récupération des informations de l'utilisateur connecté
// Utilisable depuis une page ou une route API
export async function fetchUserInfo() {
  const cookieStore = await cookies()
  const token = cookieStore.get('sportsee_token')?.value

  // Vérification de la présence du cookie
  if (!token) {
    throw new UserInfoError(401)
  }

  // Appel du backend SportSee
  const response = await fetch(
    'http://localhost:8000/api/user-info',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    }
  )

  // Gestion des erreurs d'authentification
  if (response.status === 401 || response.status === 403) {
    throw new UserInfoError(response.status)
  }

  // Gestion des autres erreurs
  if (!response.ok) {
    throw new Error(
      'Impossible de récupérer les informations utilisateur.'
    )
  }

  return response.json()
}

// Récupération du profil depuis les pages protégées
// avec redirection en cas d'erreur d'authentification
export default async function getUserInfo() {
  try {
    return await fetchUserInfo()
  } catch (error) {
    if (error instanceof UserInfoError) {
      redirect('/')
    }

    throw error
  }
}