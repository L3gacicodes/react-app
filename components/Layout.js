import Nav from './Nav'
import Footer from './Footer'
import styles from '../styles/Layout.module.css'

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <Nav />
      <div className={styles.content}>{children}</div>
      <Footer />
    </div>
  )
}