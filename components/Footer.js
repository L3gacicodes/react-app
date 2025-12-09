import styles from '../styles/Layout.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Kamzy</p>
    </footer>
  )
}