import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Image from 'next/image'
import styles from './page.module.css'
import DashboardHeader from '@/components/DashboardHeader/DashboardHeader'
import { PreviousWeekButton, WeekOffsetDisplay } from '@/components/ActivityPeriodTest/ActivityPeriodTest'
import HeartRateByWeek from '@/components/HeartRateByWeek/HeartRateByWeek'
import mockSportsee from "../data/mockSportsee.json";
import WeeklyRunsChart from '@/components/WeeklyRunsChart/WeeklyRunsChart'
import WeeklyDistanceChart from '@/components/WeeklyDistanceChart/WeeklyDistanceChart'
import WeeklyDistanceByPeriod from '@/components/WeeklyDistanceByPeriod/WeeklyDistanceByPeriod'
import DashboardFooter from '@/components/DashboardFooter/DashboardFooter'



export default async function DashboardPage() {
 
  

 // Gestion de la session utilisateur avec le cookie 'sportsee_token'
  const cookieStore = await cookies()
  const token = cookieStore.get('sportsee_token')?.value

  
  if (!token) {
    redirect('/connexion')
  }

  const response = await fetch('http://localhost:8000/api/user-info', {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  })

  if (response.status === 401 || response.status === 403) {
    redirect('/connexion')
  }

  if (!response.ok) {
    throw new Error('Impossible de vérifier la session SportSee.')
  }

  // Récupération des données de l'utilisateur depuis le fichier mockSportsee.json
  const {userActivity} = mockSportsee;

  const { profile, statistics } = mockSportsee.userInfo
  const lifeTimeDistance = String(statistics.totalDistance)

  const sessionS4 =userActivity.filter((session) => {
    return session.date >= "2024-12-30" && session.date <= "2025-01-05";
  }).reduce((total, session) => {
    return total + session.distance;
  }, 0);

  // Données pour tester le graphique des distances parcourues
  const weeks = [
  { week: 'S1', start: '2024-12-09', end: '2024-12-15' },
  { week: 'S2', start: '2024-12-16', end: '2024-12-22' },
  { week: 'S3', start: '2024-12-23', end: '2024-12-29' },
  { week: 'S4', start: '2024-12-30', end: '2025-01-05' },
  ]
  const distanceWeeks = [
    { start: '2024-12-02', end: '2024-12-08' },
    ...weeks,
  ]


  const weeklyDistanceData = weeks.map(({ week, start, end }) => {
    const sessions = userActivity.filter(
      (session) => session.date >= start && session.date <= end,
    )
    const distance = sessions.reduce(
      (total, session) => total + session.distance,
    0,
    )
    return { week, distance }
  })

  const totalDistance = userActivity.reduce((total, session) => {
    return total + session.distance;
  }, 0);

  // Données pour le graphique de la fréquence cardiaque
  const averageHeartRate = userActivity[0].heartRate.average; 
  

  // Données pour le graphique des courses hebdomadaires
  const weeklyGoal = 6;
  
  const selectedWeek = weeks[weeks.length - 1]

  const weeklySessions = userActivity.filter(
    (session) =>
      session.date >= selectedWeek.start && session.date <= selectedWeek.end,
  )

  const heartRateData = weeklySessions.map((session) => ({
    date: session.date,
    heartAverageRate: session.heartRate.average,
    heartMaxRate: session.heartRate.max,
    heartMinRate: session.heartRate.min,
  }));


  const completedRuns = weeklySessions.length

  // Données pour les cartes de durée et de distance
  const weeklyDuration = weeklySessions.reduce(
  (total, session) => total + session.duration,
  0,
)

const weeklyDistance = weeklySessions.reduce(
  (total, session) => total + session.distance,
  0,
)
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
                  weeks={distanceWeeks} 
                  sessions={userActivity} 
                />
              </div>

              <div className={styles.weeklyCard}>
                <HeartRateByWeek 
                  weeks={weeks} 
                  sessions={userActivity} 
                /> 
              </div>
            </div>
          </div>
      
          <div>
            <div className={styles.weeklyHeading }>
              <h2 className={styles.sectionTitle}>Cette semaine</h2>
              <p className={styles.currentWeek}> Du 23/06/2025 au 29/06/2025</p>
            </div>
            <div className={styles.weeklyRunsContainer}>
              <div className={styles.weeklyCard}>
                <WeeklyRunsChart 
                  completedRuns={completedRuns} 
                  goal={weeklyGoal} 
                />      
              </div>
      
              <div className={styles.weeklyStats}>
                <div className={styles.weeklyCard}> 
                 <h3 className={styles.weeklyStatTitle}>Durée de l'activité </h3>
                  <p className={styles.weeklyStatTimeText}><span className={styles.weeklyStatTimeValue}>{weeklyDuration}</span> minutes</p>
                </div>
                <div className={styles.weeklyCard}>
                  <h3 className={styles.weeklyStatTitle}>Distance</h3>
                  <p className={styles.weeklyStatDistanceText}>
                    <span className={styles.weeklyStatDistanceValue}>
                      {weeklyDistance.toFixed(1)} 
                    </span> 
                     kilomètres
                  </p>
                </div>
              </div>
            </div>
          </div>
       </main>  
      </div>
      <DashboardFooter />
    </>
)}