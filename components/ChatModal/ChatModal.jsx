"use client";

import { useRef, useState, useEffect } from "react";
import ChatInput from "../ChatInput/ChatInput";
import ChatSuggestions from "../ChatSuggestions/Chatsuggestions"; 
import ChatMessage from "../ChatMessage/ChatMessage";
import ChatLoader from "../ChatLoader/ChatLoader";
import getChatHistory from "@/lib/getChatHistory";
import styles from "./ChatModal.module.css";



export default function ChatModal({
    profilePicture,
    buttonClassName,
    labelClassName,
}) {

  // Référence vers la modale
  const dialogRef = useRef(null);
  const messagesRef = useRef(null);
  const reconnectButtonRef = useRef(null);

  // Message en cours de rédaction
  const [message, setMessage] = useState("");

  // Ensemble des messages de la conversation
  const [messages, setMessages] = useState([]);

  // État de chargement de la réponse
  const [isLoading, setIsLoading] = useState(false);
  
  // Message d'erreur
  const [error, setError] = useState(null);

  // Perte de la session utilisateur
  const [sessionLost, setSessionLost] = useState(false);

  // Défilement automatique de la conversation
useEffect(() => {
  const container = messagesRef.current;

  if (!container) {
    return;
  }

  // Vérification des préférences d'accessibilité
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Défilement vers le dernier message
  container.scrollTo({
    top: container.scrollHeight,
    behavior: prefersReducedMotion ? "instant" : "smooth",
  });

}, [messages, isLoading, error]);


// Déplacement du focus lors de la perte de session
useEffect(() => {
  if (sessionLost && dialogRef.current?.open) {
    reconnectButtonRef.current?.focus();
  }

}, [sessionLost]);


  // Ouverture de la modale
  function openModal() {
    dialogRef.current.showModal();

    const container = messagesRef.current;

    if (container) {
        container.scrollTo({
            top: container.scrollHeight,
            behavior: "instant",
        });
    }
}

  // Fermeture de la modale
  function closeModal() {
    dialogRef.current.close();
  }

  // Retour vers la page de connexion
  function handleReconnect() {
    window.location.replace("/");
  }

  // Empêche la fermeture native si la session est perdue
  function handleCancel(event) {
    if (sessionLost) {
      event.preventDefault();
    }
  }

  // Gestion de l'enfoncement de la touche Échap
  function handleDialogKeyDown(event) {
    if (event.key === "Escape" && sessionLost) {
      event.preventDefault();
   }
  }

  // Gestion du relâchement de la touche Échap
  function handleDialogKeyUp(event) {
    if (event.key === "Escape" && sessionLost) {
      handleReconnect();
    }
  }

  // Sélection d'une question suggérée
  function handleSuggestionClick(suggestion) {
    setMessage(suggestion);
  }

  // Envoi d'un message utilisateur
  async function handleSendMessage() {
    // Nettoyage du message
    const trimmedMessage = message.trim();

    // Vérification du message
    if (
        !trimmedMessage || 
        trimmedMessage.length > 2000 || 
        isLoading ||
        sessionLost
    ) {
        return;
    }

    // Préparation de l'historique de conversation
    const history = getChatHistory(messages);

    // Réinitialisation de l'erreur précédente
    setError(null);

    // Création du nouveau message
    const newMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmedMessage,
    };

     // Ajout du message à la conversation
    setMessages((previousMessages) => [
        ...previousMessages,
        newMessage,
    ]);

    // Réinitialisation du champ de saisie
    setMessage("");

     // Début du chargement
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: trimmedMessage,
          history,
        }),
      });
       
      // Gestion des erreurs d'authentification
      if (response.status === 401 || response.status === 403) {
          
        // Suppression de la conversation
        setMessages([]);

        // Suppression du message en cours de rédaction
        setMessage("");

        // Signalement de la perte de session
        setSessionLost(true);

        // Message adapté au statut HTTP
        setError(
          response.status === 401
            ? "Votre session a expiré. Veuillez vous reconnecter."
            : "L'accès à vos données est refusé. Veuillez vous reconnecter."
        );

        // Retour à la connexion si la modale a déjà été fermée
        if (!dialogRef.current?.open) {
          handleReconnect();
        }

        return;
      }

      // Récupération de la réponse
      const data = await response.json();

      // Gestion des autres erreurs HTTP
      if (!response.ok) {
        setError(
        data.error || "Une erreur est survenue."
      );

        return;
      }

      // Création du message du Coach AI
      const assistantMessage = {
        id: crypto.randomUUID(),
        role : "assistant",
        content: data.reply,
      };

      // Ajout de la réponse à la conversation
      setMessages((previousMessages)=> [
        ...previousMessages,
        assistantMessage,
      ]);

    } catch {
        // Gestion des erreurs réseau
        setError(
          "Impossible de contacter le coach. Veuillez réessayer."
        );

    } finally {
      // Fin du chargement, même en cas d'erreur
      setIsLoading(false);
    }
  }



  return (
    <>
      <button
        type="button"
        className={buttonClassName}
        onClick={openModal}
        aria-haspopup="dialog"
        aria-label="Lancer une conversation avec le coach AI"
      >
  
        <span className={labelClassName}>
            Lancer une conversation
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.modal}
        aria-label="Coach AI SportSee"
        onCancel={handleCancel}
        onKeyDown={handleDialogKeyDown}
        onKeyUp={handleDialogKeyUp}
        onClose={() => {
          if (sessionLost) {
            handleReconnect();
          }
        }}
      >

        <div className={styles.modalContent}>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeModal}
          >
            Fermer
            <span aria-hidden="true">×</span>
          </button>

          {/* Gestion de la perte de session */}
          {sessionLost ? (
            <div className={styles.sessionError}>

              <h2 className={styles.sessionTitle}>
                Connexion requise
              </h2>

               <p
                className={styles.errorMessage}
                role="alert"
              >
               {error}
              </p>

              <button
                ref={reconnectButtonRef}
                type="button"
                className={styles.reconnectButton}
                onClick={handleReconnect}
              >
                Se reconnecter
              </button>

            </div>
          ) : (
            <>
              {/* Affichage du titre ou de la conversation */}
              {messages.length === 0 ? (
                <h2 className={styles.title}>
                   Posez vos questions sur votre programme,
                <br />
                  vos performances ou vos objectifs
                </h2>
              ) : (
                <div
                  ref={messagesRef}
                  className={styles.messages}
                  role="log"
                  aria-label="Conversation avec Coach AI"
                  tabIndex={0}
                >
     
                 {/* Affichage des messages */}
                 {messages.map((item) => (
                  <ChatMessage
                    key={item.id}
                    message={item}
                    profilePicture={profilePicture}
                  />
                 ))}

                 {/* Animation de chargement */}
                 {isLoading && <ChatLoader />}

                 {/* Gestion des autres erreurs */}
                 {error && (
                    <p
                     className={styles.errorMessage}
                     role="alert"
                    >
                     {error}
                    </p>
                  )}
                </div>
              )}

              {/* Zone de saisie et suggestions */}
              <div className={styles.chatBottom}>
                <ChatInput
                  message={message}
                  setMessage={setMessage}
                  onSend={handleSendMessage}
                  isLoading={isLoading}
                />

                <ChatSuggestions
                  onSelect={handleSuggestionClick}
                />
                <p className={styles.disclaimer}>
                  Coach AI peut commettre des erreurs. Ses conseils
                  sont indicatifs et ne remplacent pas l’avis d’un
                  professionnel du sport ou de santé.
                </p>
              </div>
            </>
          )}
        </div> 
      </dialog>
    </>
  );
}