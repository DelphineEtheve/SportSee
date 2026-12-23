// Nombre maximal de messages historiques
export const MAX_HISTORY_LENGTH = 6;

// Taille maximale de l'historique en caractères
export const MAX_HISTORY_CHARS = 6000;

// Préparation de l'historique de conversation
export default function getChatHistory(messages) {
  const history = [];

  let totalCharacters = 0;

  // Parcours des messages du plus récent au plus ancien
  for (let i = messages.length - 1; i > 0; i--) {
    const assistantMessage = messages[i];
    const userMessage = messages[i - 1];

    // Vérification d'un échange complet
    if (
      assistantMessage.role !== "assistant" ||
      userMessage.role !== "user"
    ) {
      continue;
    }

    // Calcul de la taille de l'échange
    const exchangeLength =
      userMessage.content.length +
      assistantMessage.content.length;

    // Vérification des limites
    if (
      history.length >= MAX_HISTORY_LENGTH ||
      totalCharacters + exchangeLength > MAX_HISTORY_CHARS
    ) {
      break;
    }

    // Ajout de l'échange dans l'ordre chronologique
    history.unshift(
      {
        role: "user",
        content: userMessage.content,
      },
      {
        role: "assistant",
        content: assistantMessage.content,
      }
    );

    totalCharacters += exchangeLength;

    // La question associée a déjà été traitée
    i--;
  }

  return history;
}