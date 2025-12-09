import Link from 'next/link'
import styles from '../styles/Nav.module.css'

export default function Nav() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>Kamzy</Link>
        <div className={styles.links}>
          <Link href="/about" className={styles.link}>About</Link>
          <Link href="/projects" className={styles.link}>Projects</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
        </div>
      </nav>
    </header>
  )
}