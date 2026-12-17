"use client";

import { useRef, useState, useEffect } from "react";
import ChatInput from "../ChatInput/ChatInput";
import ChatSuggestions from "../ChatSuggestions/Chatsuggestions"; 
import ChatMessage from "../ChatMessage/ChatMessage";
import ChatLoader from "../ChatLoader/ChatLoader";
import { mockChatMessages } from "@/app/data/mockChatMessages";
import styles from "./ChatModal.module.css";



export default function ChatModal({
    profilePicture,
    buttonClassName,
    labelClassName,
}) {

  // Référence vers la modale
  const dialogRef = useRef(null);
  const timeoutRef = useRef(null);
  const messagesRef = useRef(null);

  // Message en cours de rédaction
  const [message, setMessage] = useState("");

  // Ensemble des messages de la conversation
  const [messages, setMessages] = useState([]);

  // État de chargement de la réponse
  const [isLoading, setIsLoading] = useState(false);
  
  // Nettoyage de la temporisation
  useEffect(() => {
    return () => {
        clearTimeout(timeoutRef.current);
    };
  }, []);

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
  }, [messages, isLoading]);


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

  // Sélection d'une question suggérée
  function handleSuggestionClick(suggestion) {
    setMessage(suggestion);
  }

  // Envoi d'un message utilisateur
  function handleSendMessage() {
    // Nettoyage du message
    const trimmedMessage = message.trim();

    // Vérification du message
    if (
        !trimmedMessage || 
        trimmedMessage.length > 2000 || 
        isLoading
    ) {
        return;
    }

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

    // Simulation du temps de réponse de l'IA
    timeoutRef.current = setTimeout(() => {
    
        // Création de la réponse fictive
        const assistantMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: mockChatMessages[1].content,
        };

        // Ajout de la réponse à la conversation
        setMessages((previousMessages) => [
            ...previousMessages,
            assistantMessage,
        ]);

        // Fin du chargement
        setIsLoading(false);

        timeoutRef.current = null;
    }, 3000);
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
        aria-labelledby="Coach AI Sportsee"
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
                    {messages.map((item) => (
                        <ChatMessage
                            key={item.id}
                            message={item}
                            profilePicture={profilePicture}
                        />
                    ))}

                    {isLoading && <ChatLoader />}
                </div>
            )}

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
          </div>
        </div>
      </dialog>
    </>
  );
}