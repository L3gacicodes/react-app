import Image from 'next/image'
import styles from '../styles/ProjectCard.module.css'

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image src={project.image} alt={project.title} width={640} height={360} />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <a className={styles.link} href={project.url} target="_blank" rel="noopener noreferrer">Visit</a>
      </div>
    </article>
  )
}