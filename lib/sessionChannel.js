// Nom du canal de communication entre les onglets
export const SESSION_CHANNEL = "sportsee-session";

// Types d'événements liés à l'authentification
export const SESSION_EVENTS = {
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
};

// Diffusion d'un changement de session
export function notifySessionChange(type) {
  // Vérification de la compatibilité du navigateur
  if (typeof BroadcastChannel === "undefined") {
    return;
  }

  let channel;

  try {
    // Ouverture du canal de communication
    channel = new BroadcastChannel(SESSION_CHANNEL);

    // Diffusion de l'événement
    channel.postMessage({ type });

  } catch {
    console.warn(
      "La synchronisation des sessions est indisponible."
    );
  } finally {
    // Libération des ressources
    channel?.close();
  }
}