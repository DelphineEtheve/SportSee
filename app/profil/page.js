import getUserInfo from '@/lib/getUserInfo'
import mockSportsee from "../data/mockSportsee.json";
import Image from 'next/image'
import DashboardHeader from '@/components/DashboardHeader/DashboardHeader'
import DashboardFooter from '@/components/DashboardFooter/DashboardFooter'
import ProfileIdentity from '@/components/ProfileIdentity/ProfileIdentity'
import styles from './page.module.css'

export default async function MonProfilPage() {
  
 await getUserInfo()

 /* const { profile, statistics } = await getUserInfo()*/

    
  // Ici, vous pouvez utiliser le token pour récupérer les informations du profil utilisateur
  const {userActivity} = mockSportsee;

  const { profile, statistics } = mockSportsee.userInfo

  return (
    <>
        
        <main className={styles.profilContainer} aria-label="Contenu principal de la page Mon Profil">
            <DashboardHeader />
            <h1 className={styles.visuallyHidden}>Mon Profil</h1>

            <div className={styles.profilContent}>
                <section className={styles.profileSummary} aria-label="Résumé du profil">
                    <div className={styles.headerProfil}>
                        <ProfileIdentity profile={profile} />
                    </div>
                    <div className={styles.infoProfil}>
                        <h2>Votre profil</h2>
                        <p>Âge : {profile.age}</p>
                        <p>Taille : {profile.height} cm</p>
                        <p>Poids : {profile.weight} kg</p>                        
                    </div>  
                </section>

                <section className={styles.activitySummary} aria-label="Résumé de l'activité">
                    <div className={styles.activitySummaryHeader}>
                        <h2>Vos statistiques</h2>
                        <p>depuis le {new Date(profile.createdAt).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            timeZone: 'UTC',
                        })}</p>
                    </div>
                    
                    <div className={styles.activitySummaryContent}>
                        <div className={styles.statCard}>
                            <p>Temps total couru</p>
                            <p className={styles.statValueInfo}><span className={styles.statValue}>{Math.floor(statistics.totalDuration / 60)}h</span>
                                {" "}{statistics.totalDuration % 60}min
                            </p>
                           
                        </div>

                        <div className={styles.statCard}>
                            <p>Distance totale parcourue</p>
                            <p className={styles.statValueInfo}><span className={styles.statValue}>{statistics.totalDistance}</span> km</p>
                        </div>

                        <div className={styles.statCard}>
                            <p>Nombre de sessions</p>
                            <p className={styles.statValueInfo}><span className={styles.statValue}>{statistics.totalSessions}</span> sessions</p>
                        </div>
                    </div>
                </section>  
            </div>
        </main>

        <DashboardFooter />
    </>
    )
}