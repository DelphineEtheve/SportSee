import styles from "./ChatInput.module.css";

export default function ChatInput({ message, setMessage }) {
  return (
    <form
      className={styles.chatForm}
      onSubmit={(event) => event.preventDefault()}
    >
      <div className={styles.inputContainer}>

        <span
          className={styles.icon}
          aria-hidden="true"
        >
          ✧
        </span>

        <textarea
          className={styles.textarea}
          placeholder="Comment puis-je vous aider ?"
          aria-label="Votre message au coach"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={2000}
          rows={3}
        />

      </div>

      <button
        type="submit"
        className={styles.sendButton}
        aria-label="Envoyer le message"
      >
        ↑
      </button>
    </form>
  );
}