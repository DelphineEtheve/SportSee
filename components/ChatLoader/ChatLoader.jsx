import styles from "./ChatLoader.module.css";
import Image from "next/image";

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
        <Image
          src="/images/icone_ai.svg"
          alt=""
          width={24}
          height={24}
          className={styles.coachIcon}
        />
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