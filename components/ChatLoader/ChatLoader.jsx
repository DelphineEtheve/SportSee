import styles from "./ChatLoader.module.css";

export default function ChatLoader() {
  return (
    <div
      className={styles.loader}
      role="status"
    >
      {/* Avatar du Coach AI */}
      <div
        className={styles.coachAvatar}
        aria-hidden="true"
      >
        ✦
      </div>

      {/* Points animés */}
      <div
        className={styles.dots}
        aria-hidden="true"
      >
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>

      {/* Information destinée aux lecteurs d'écran */}
      <span className={styles.srOnly}>
        Le Coach AI prépare sa réponse.
      </span>
    </div>
  );
}