"use client";

import { useRef, useState } from "react";
import ChatInput from "../ChatInput/ChatInput";
import ChatSuggestions from "../ChatSuggestions/Chatsuggestions"; 
import styles from "./ChatModal.module.css";


export default function ChatModal() {
  // Référence vers la modale
  const dialogRef = useRef(null);

  // Contenu du champ de saisie
  const [message, setMessage] = useState("");

  // Ouverture de la modale
  function openModal() {
    dialogRef.current.showModal();
  }

  // Fermeture de la modale
  function closeModal() {
    dialogRef.current.close();
  }

  // Sélection d'une question suggérée
  function handleSuggestionClick(suggestion) {
    setMessage(suggestion);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
      >
        Coach AI
      </button>

      <dialog
        ref={dialogRef}
        className={styles.modal}
        aria-labelledby="chat-title"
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

          <h2 id="chat-title" className={styles.title}>
            Posez vos questions sur votre programme,
            <br />
            vos performances ou vos objectifs
          </h2>
          <div className={styles.chatBottom}>
            <ChatInput
                message={message}
                setMessage={setMessage}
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