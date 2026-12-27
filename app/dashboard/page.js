import Image from 'next/image'
import styles from './page.module.css'
import ChatModal from '@/components/ChatModal/ChatModal'
import DashboardHeader from '@/components/DashboardHeader/DashboardHeader'
import HeartRateByWeek from '@/components/HeartRateByWeek/HeartRateByWeek'
import WeeklyDistanceByPeriod from '@/components/WeeklyDistanceByPeriod/WeeklyDistanceByPeriod'
import DashboardFooter from '@/components/DashboardFooter/DashboardFooter'
import ProfileIdentity from '@/components/ProfileIdentity/ProfileIdentity'
import getUserInfo from '@/lib/getUserInfo'
import { CurrentWeekLabel, WeeklyActivityByWeek,} from '@/components/BrowserWeekComponents'

import getRecentRuns from '@/lib/getRecentRuns'
import buildChatUserContext from '@/lib/buildChatUserContext'

export default async function DashboardPage() {
 
  

 
const userInfo = await getUserInfo()

// Test temporaire de récupération des données du chatbot
if (process.env.NODE_ENV === 'development') {
  const recentRuns = await getRecentRuns(
    userInfo.profile.createdAt
  )

  const chatContext = buildChatUserContext(
    userInfo,
    recentRuns
  )

  console.log('Test du contexte sportif du chatbot')

  console.log({
    nombreDeCourses: chatContext.recentRuns.length,

    profilDisponible: Boolean(chatContext.profile),

    statistiquesDisponibles: Boolean(chatContext.statistics),

    triDecroissant: chatContext.recentRuns.every(
      (run, index, runs) =>
        index === 0 || run.date <= runs[index - 1].date
    ),
  })
}

  const { profile, statistics, weeklyGoal } = userInfo
  const lifeTimeDistance = String(statistics.totalDistance)

 
  return (
  <>
   <div className={styles.dashboardContainer}> 
      <DashboardHeader/>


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

              <ChatModal
                profilePicture={profile.profilePicture}
                buttonClassName={styles.coachButton}
                labelClassName={styles.buttonLabel}
              />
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
                <WeeklyDistanceByPeriod />
              </div>

              <div className={styles.weeklyCard}>
                <HeartRateByWeek /> 
              </div>
            </div>
          </div>
      
          <div>
            <div className={styles.weeklyHeading }>
              <h2 className={styles.sectionTitle}>Cette semaine</h2>
              <CurrentWeekLabel className={styles.currentWeek} />
            </div>

              <WeeklyActivityByWeek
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