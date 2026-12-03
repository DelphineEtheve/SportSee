import Image from 'next/image'
import Link from 'next/link'
import styles from './DashboardFooter.module.css'
import AnimatedLogoIcon from '../AnimatedLogoIcon/AnimatedLogoIcon'


export default function DashboardFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p>&copy; 2023 Sportsee. Tous droits réservés.</p>
      </div>
      <div className={styles.footerNavigation}>
        <button type="button" disabled>Conditions générales</button>
        <button type="button" disabled>Contact</button>
       <AnimatedLogoIcon />
      </div>
    </footer>
  )
}