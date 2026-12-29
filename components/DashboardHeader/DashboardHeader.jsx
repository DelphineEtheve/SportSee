import Image from 'next/image'
import Link from 'next/link'
import styles from './DashboardHeader.module.css'
import AnimatedLogoIcon from '../AnimatedLogoIcon/AnimatedLogoIcon'
import LogoutButton from '../Logout/LogoutButton'
import SessionSync from '../SessionSync/SessionSync'


export default function DashboardHeader() {
  return (
    <header className={styles.header}>
      <SessionSync />

      <Link className={styles.logoLink} href="/dashboard" aria-label="SportSee — Tableau de bord">
        <AnimatedLogoIcon />
        <Image
          src="/images/LogoNom.png"
          alt="SportSee"
          width={160}
          height={24}
          className={styles.logo}
        />
      </Link>

      <nav className={styles.nav} aria-label="Navigation principale">
        <Link href="/dashboard">Dashboard</Link>

        <button type="button" disabled>
          Coach AI
        </button>

        <Link href="/profil" > Mon profil</Link>
        
        <LogoutButton className={styles.logout} />
      </nav>
    </header>
  )
}