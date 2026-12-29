"use client";

import { useEffect } from "react";
import {
  SESSION_CHANNEL,
  SESSION_EVENTS,
} from "@/lib/sessionChannel";

export default function SessionSync() {

  useEffect(() => {
    // Vérification de la compatibilité du navigateur
    if (typeof BroadcastChannel === "undefined") {
      return;
    }

    let channel;

    try {
      // Ouverture du canal de communication
      channel = new BroadcastChannel(SESSION_CHANNEL);
    } catch {
      console.warn(
        "La synchronisation des sessions est indisponible."
      );

      return;
    }

    // Réception des événements de session
    function handleSessionChange(event) {
      const type = event.data?.type;

      // Déconnexion dans un autre onglet
      if (type === SESSION_EVENTS.LOGOUT) {
        window.location.replace("/");
        return;
      }

      // Nouvelle connexion dans un autre onglet
      if (type === SESSION_EVENTS.LOGIN) {
        window.location.reload();
      }
    }

    // Écoute des événements
    channel.addEventListener(
      "message",
      handleSessionChange
    );

    // Nettoyage lors du démontage du composant
    return () => {
      channel.removeEventListener(
        "message",
        handleSessionChange
      );

      channel.close();
    };

  }, []);

  return null;
}