"use client";

import { useRef } from "react";
import styles from "./ChatModal.module.css";

export default function ChatModal() {
  const dialogRef = useRef(null);

  // Ouverture de la modale
  function openModal() {
    dialogRef.current.showModal();
  }

  // Fermeture de la modale
  function closeModal() {
    dialogRef.current.close();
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

        </div>
      </dialog>
    </>
  );
}