import {fetchUserInfo} from '@/lib/getUserInfo'
import getRecentRuns from '@/lib/getRecentRuns'
import buildChatUserContext from '@/lib/buildChatUserContext'
import formatChatUserContext from '@/lib/formatChatUserContext'

// Récupération et préparation du contexte sportif du chatbot
export default async function getChatUserContext() {
  // Récupération du profil de l'utilisateur connecté
  const userInfo = await fetchUserInfo()

  // Récupération des dix dernières courses
  const recentRuns = await getRecentRuns(
    userInfo.profile.createdAt
  )

  // Construction du contexte sportif
  const chatContext = buildChatUserContext(
    userInfo,
    recentRuns
  )

  // Formatage du contexte destiné à l'IA
  return formatChatUserContext(chatContext)
}