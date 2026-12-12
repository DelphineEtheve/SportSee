// Nombre maximal de caractères autorisés
const MAX_MESSAGE_LENGTH = 2000;

export async function POST(request) {
  // Récupération des données envoyées par le frontend
  const body = await request.json().catch(() => null);

  // Vérification du type du message
  if (typeof body?.message !== "string") {
    return Response.json(
      { error: "Le message doit être une chaîne de caractères." },
      { status: 400 }
    );
  }

  // Suppression des espaces inutiles
  const message = body.message.trim();

  // Vérification que le message n'est pas vide
  if (!message) {
    return Response.json(
      { error: "Le message ne peut pas être vide." },
      { status: 400 }
    );
  }

  // Vérification de la longueur du message
  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      {
        error: `Le message ne doit pas dépasser ${MAX_MESSAGE_LENGTH} caractères.`,
      },
      { status: 413 }
    );
  }

  // Réponse temporaire du backend
  return Response.json({
    reply: `J'ai bien reçu ton message : ${message}`,
  });
}