import Image from 'next/image'
import styles from './ProfileIdentity.module.css'

export default function ProfileIdentity({ profile }) {
  // Formatage de la date d'inscription
  const createdAt = new Date(
    profile.createdAt
  ).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <div className={styles.profileIdentity}>

      {/* Photographie de profil */}
      <div
        className={styles.profilePhoto}
        aria-hidden="true"
      >
        {profile.profilePicture ? (
          <Image
            src={profile.profilePicture}
            alt=""
            fill
            unoptimized
            className={styles.profileImage}
          />
        ) : (
          <span>👤</span>
        )}
      </div>

      {/* Identité de l'utilisateur */}
      <div>
        <p className={styles.profileName}>
          {profile.firstName} {profile.lastName}
        </p>

        <p className={styles.profileSince}>
          Membre depuis le {createdAt}
        </p>
      </div>

    </div>
  )
}