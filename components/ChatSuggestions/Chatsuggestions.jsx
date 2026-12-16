import styles from "./ChatSuggestions.module.css";

const suggestions = [
  "Comment améliorer mon endurance ?",
  "Que signifie mon score de récupération ?",
  "Peux-tu m'expliquer mon dernier graphique ?",
];

export default function ChatSuggestions({ onSelect }) {
  return (
    <div className={styles.suggestions}>
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          className={styles.suggestionButton}
          onClick={() => onSelect(suggestion)}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}