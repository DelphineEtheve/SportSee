import { fetchUserInfo } from '@/lib/getUserInfo'
import { getChatActivityData } from '@/lib/getRecentRuns'
import buildChatUserContext from '@/lib/buildChatUserContext'
import formatChatUserContext from '@/lib/formatChatUserContext'

// Récupération et préparation du contexte sportif du chatbot
export default async function getChatUserContext() {
  // Récupération du profil de l'utilisateur connecté
  const userInfo = await fetchUserInfo()

  // Récupération des dernières courses
  // et des statistiques hebdomadaires
  const { recentRuns, weeklyStats } =
    await getChatActivityData(userInfo.profile.createdAt)

  // Construction du contexte sportif
  const chatContext = buildChatUserContext(
    userInfo,
    recentRuns,
    weeklyStats
  )

  // Formatage du contexte destiné à l'IA
  return formatChatUserContext(chatContext)
}