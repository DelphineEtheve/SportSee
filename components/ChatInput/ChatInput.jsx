import styles from "./ChatInput.module.css";

export default function ChatInput({ 
    message, 
    setMessage, 
    onSend,
    isLoading,
 }) {

    // Soumission du formulaire
    function handleSubmit(event) {
        event.preventDefault();

        onSend();
    }

    // Gestion de la touche Entrée
    function handleKeyDown(event) {
        if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
        ) {
            event.preventDefault();

            if (isLoading && !event.repeat) {
                event.currentTarget.form.requestSubmit();
            }
        }
    }

    return (
    <form
      className={styles.chatForm}
      onSubmit={handleSubmit}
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
          maxLength={2000}
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
        />

      </div>

      <button
        type="submit"
        className={styles.sendButton}
        aria-label="Envoyer le message"
        disabled={!message.trim()|| isLoading}
      >
        ↑
      </button>
    </form>
  );
}