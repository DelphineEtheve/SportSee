import { SYSTEM_PROMPT } from "@/lib/chatSystemPrompt";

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

  // Récupération de la clé API Groq
  const apiKey = process.env.GROQ_API_KEY?.trim();

  // Vérification de la présence de la clé API
  if (!apiKey) {
    return Response.json(
      { error: "Service non configuré." },
      { status: 500 }
    );
  }


  // Délai maximal de 15 secondes
  const signal = AbortSignal.timeout(15000);

  try {
    // Envoi du message à l'API Groq
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },

        body: JSON.stringify({
          model: "openai/gpt-oss-20b",

          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT,
            },
            {
              role: "user",
              content: message,
            },
          ],

          reasoning_effort: "low",

          max_completion_tokens: 1024,
        }),

        signal,
      }
    );

    // Affichage du statut de la requête
    console.info("Statut Groq", response.status);

    // Gestion des limites d'utilisation de Groq
    if (response.status === 429) {
      return Response.json(
        { error: "Limite atteinte. Réessaie plus tard." },
        { status: 429 }
      );
    }

    // Vérification de la réponse de Groq
if (!response.ok) {
  const errorData = await response.json().catch(() => null);

  console.error("Erreur Groq :", {
    status: response.status,
    type: errorData?.error?.type,
    code: errorData?.error?.code,
  });

  return Response.json(
    { error: "Le coach est indisponible." },
    { status: 502 }
  );
}

    // Récupération des données de Groq
    const data = await response.json();

    // Extraction de la réponse de l'IA
    const reply = data?.choices?.[0]?.message?.content;

    // Vérification de la réponse
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json(
        { error: "La réponse du coach est invalide." },
        { status: 502 }
      );
    }

    // Envoi de la réponse au frontend
    return Response.json({ reply: reply.trim() });

  } catch {
    // Journalisation de l'erreur sans données sensibles
    console.warn(
      signal.aborted
        ? "Délai Groq dépassé"
        : "Échec de la communication avec Groq"
    );

    // Gestion du délai dépassé et des erreurs réseau
    return Response.json(
      {
        error: signal.aborted
          ? "Le coach met trop de temps à répondre."
          : "Impossible de joindre le coach.",
      },
      { status: signal.aborted ? 504 : 502 }
    );
  };
}