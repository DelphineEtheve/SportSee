import Image from 'next/image'
import styles from './AnimatedLogoIcon.module.css'

export default function AnimatedLogoIcon() {
    return (
        <span className={styles.animatedLogo}>
            <Image
                src="/images/logo-icon-default.png"
                alt="SportSee"
                width={20}
                height={20}
                className={styles.logoRest}
            />
            <Image
                src="/images/logo-icon-hover.png"
                alt=""
                width={20}
                height={20}
                className={styles.logoHover}
            />
        </span>
    )
}