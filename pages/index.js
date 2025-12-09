import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>Hi, I am Kamzy</h1>
          <p className={styles.subtitle}>Frontend Developer building clean, fast web experiences</p>
          <div className={styles.actions}>
            <Link href="/projects" className={styles.primaryBtn}>View Projects</Link>
            <Link href="/contact" className={styles.secondaryBtn}>Contact Me</Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image src="https://images.unsplash.com/photo-1544005313-94ddf0286df2" alt="Profile" width={320} height={320} priority />
        </div>
      </section>
    </main>
  )
}