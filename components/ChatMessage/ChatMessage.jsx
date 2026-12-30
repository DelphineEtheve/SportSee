import Image from "next/image";
import styles from "./ChatMessage.module.css";

export default function ChatMessage({ 
    message,
    profilePicture,
   }) {
  // Identifier l'auteur du message
  const isUser = message.role === "user";

  return (
    <div
      className={`${styles.messageRow} ${
        isUser ? styles.userRow : styles.assistantRow
      }`}
    >
      {/* Avatar du Coach AI */}
      {!isUser && (
        <div
          className={styles.coachAvatar}
          aria-hidden="true"
        >
           <Image
            src="/images/icone_ai.svg"
            alt=""
            width={24}
            height={24}
            className={styles.coachIcon}
          />
        </div>
      )}

      {/* Contenu du message */}
      <div className={styles.messageContent}>

        {/* Nom de l'auteur */}
        {!isUser && (
          <span className={styles.coachName}>
            Coach AI
          </span>
        )}

        {/* Bulle de conversation */}
        <p
          className={`${styles.bubble} ${
            isUser ? styles.userBubble : styles.assistantBubble
          }`}
        >
          {isUser && (
            <span className={styles.srOnly}>
              Vous :{" "}
            </span>
          )}

          {message.content}
        </p>

      </div>

      {/* Avatar de l'utilisateur */}
      {isUser && (
        <div
          className={styles.userAvatar}
          aria-hidden="true"
        >
           {profilePicture ? (
            <Image
              src={profilePicture}
              alt=""
              fill
              unoptimized
              className={styles.profileImage}
            />
          ) : (
            <span>👤</span>
          )}
        </div>
      )}
    </div>
  );
}