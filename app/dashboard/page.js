import Image from 'next/image'
import styles from './page.module.css'
import DashboardHeader from '@/components/DashboardHeader/DashboardHeader'
import HeartRateByWeek from '@/components/HeartRateByWeek/HeartRateByWeek'
import WeeklyDistanceByPeriod from '@/components/WeeklyDistanceByPeriod/WeeklyDistanceByPeriod'
import DashboardFooter from '@/components/DashboardFooter/DashboardFooter'
import ProfileIdentity from '@/components/ProfileIdentity/ProfileIdentity'
import getUserInfo from '@/lib/getUserInfo'
import getUserActivity from '@/lib/getUserActivity'
import { CurrentWeekLabel, WeeklyActivityByWeek,} from '@/components/BrowserWeekComponents'
export default async function DashboardPage() {
 
  

 
const userInfo = await getUserInfo()





  const userActivity = await getUserActivity('2024-12-02', '2025-01-05')

 
  // Récupération des données de l'utilisateur depuis le fichier mockSportsee.json
  //const {userActivity} = mockSportsee;

  const { profile, statistics } = userInfo
  const lifeTimeDistance = String(statistics.totalDistance)

 
  // Données pour le graphique des courses hebdomadaires
  //const weeklyGoal = 6;
  console.log({
  userInfoKeys: Object.keys(userInfo ?? {}),
  profileKeys: Object.keys(userInfo?.profile ?? {}),
  statisticsKeys: Object.keys(userInfo?.statistics ?? {}),

})
  const weeklyGoal = userInfo?.weeklyGoal ?? 6; // Valeur par défaut si weeklyGoal est undefined
  return (
  <>
   <div className={styles.dashboardContainer}> 
      <DashboardHeader />
      <main className={styles.dashboardMain}>
         <h1 className={styles.visuallyHidden}>Tableau de bord</h1>

          <div className={styles.dashboardIntro}>
            <section className={styles.coachBanner} aria-label="Coach AI">
              <p>
                <Image
                  src="/images/icone_ai.svg"
                  alt=""
                  width={20}
                  height={20}
                />
                 Posez vos questions sur votre programme, vos performances ou vos objectifs.
              </p>

              <button type="button" className={styles.coachButton} aria-label="Lancer une conversation avec le coach AI">
                <span className={styles.buttonLabel}>Lancer une conversation</span>
              </button>
            </section>

            <section className={styles.profileSummary} aria-label="Résumé du profil">
              <div>
                <ProfileIdentity profile={profile} />
              </div>

              <div className={styles.totalDistance}>
                <p>Distance totale parcourue</p>
                <strong>{lifeTimeDistance.endsWith('km') ? lifeTimeDistance : `${lifeTimeDistance} km`}</strong>
              </div>
            </section>
          </div>

          <div>
            <h2 className={styles.sectionTitle}>Vos dernières performances</h2>
                      
            <div className={styles.performanceCharts}>
              <div className={styles.weeklyCard}> 
                <WeeklyDistanceByPeriod 
                   sessions={userActivity} 
                />
              </div>

              <div className={styles.weeklyCard}>
                <HeartRateByWeek 
                  sessions={userActivity} 
                /> 
              </div>
            </div>
          </div>
      
          <div>
            <div className={styles.weeklyHeading }>
              <h2 className={styles.sectionTitle}>Cette semaine</h2>
              <CurrentWeekLabel className={styles.currentWeek} />
            </div>
              <WeeklyActivityByWeek
                initialSessions={userActivity}
                goal={weeklyGoal}
                classNames={{
                  container: styles.weeklyRunsContainer,
                  card: styles.weeklyCard,
                  stats: styles.weeklyStats,
                  statTitle: styles.weeklyStatTitle,
                  durationText: styles.weeklyStatTimeText,
                  durationValue: styles.weeklyStatTimeValue,
                  distanceText: styles.weeklyStatDistanceText,
                  distanceValue: styles.weeklyStatDistanceValue,
                }}
              />
            </div>
       </main>  
      </div>
      <DashboardFooter />
    </>
)}