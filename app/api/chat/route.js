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

     // Récupération de la clé API Mistral
    const apiKey = process.env.MISTRAL_API_KEY;

    // Vérification de la présence de la clé API
    if (!apiKey) {
     return Response.json(
        { error: "La clé API Mistral est absente." },
        { status: 500 }
     );
    }


      // Délai maximal de 15 secondes
    const signal = AbortSignal.timeout(15000);

  try {
    // Envoi du message à l'API Mistral
    const response = await fetch(
      "https://api.mistral.ai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },

        body: JSON.stringify({
          model: "mistral-small-latest",

          messages: [
            {
              role: "user",
              content: message,
            },
          ],

          max_tokens: 400,
        }),

        signal,
      }
    );

    // Affichage du statut de la requête
    console.info("Statut API Mistral :", response.status);

    // Vérification de la réponse de Mistral
   if (!response.ok) {
  if (response.status === 402) {
    const errorData = await response.json().catch(() => null);

    console.error("Erreur Mistral :", {
      status: response.status,
      type: errorData?.type,
      code: errorData?.code,
    });
  }

  return Response.json(
    { error: "Erreur lors de la communication avec Mistral." },
    { status: 502 }
  );
}

    // Récupération des données de Mistral
    const data = await response.json();

    // Extraction de la réponse de l'IA
    const reply = data?.choices?.[0]?.message?.content;

    // Vérification de la réponse
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json(
        { error: "La réponse de Mistral est invalide." },
        { status: 502 }
      );
    }

    // Envoi de la réponse au frontend
    return Response.json({ reply });

  } catch {
    // Gestion du délai dépassé
    if (signal.aborted) {
      return Response.json(
        { error: "Mistral met trop de temps à répondre." },
        { status: 504 }
      );
    }

    // Gestion des erreurs de communication
    return Response.json(
      { error: "Impossible de contacter Mistral." },
      { status: 502 }
    );
  }
  // Réponse temporaire du backend
 // return Response.json({
 //   reply: `J'ai bien reçu ton message : ${message}`,
 // });
}