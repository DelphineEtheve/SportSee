import styles from './ProfileIdentity.module.css';

export default function ProfileIdentity({ profile }) {
    return (
        <div className={styles.profileIdentity}>
                <div className={styles.profilePhoto} aria-hidden="true">
                  <img className={styles.profileImage}
                    src={profile.profilePicture}
                    alt={`Photo de profil de l'utilisateur, ${profile.firstName} ${profile.lastName}`}                   
                  />
                </div>
              
                <div>
                  <p className={styles.profileName}> {profile.firstName} {profile.lastName}</p>
                  <p className={styles.profileSince}>Membre depuis le {new Date(profile.createdAt).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}</p>
                </div>
              </div>
)}