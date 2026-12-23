/**
 * Nettoie la mise en forme des réponses générées par l'IA.
 * @param {string} text - Réponse brute de l'intelligence artificielle.
 * @returns {string} Réponse formatée pour le chatbot.
 */
export default function formatChatResponse(text) {
  // Vérification du type de la réponse
  if (typeof text !== "string") {
    return "";
  }

  return text
    // Suppression des doubles astérisques entourant du texte
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")

    // Suppression des espaces inutiles au début et à la fin
    .trim();
}