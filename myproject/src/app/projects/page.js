import Image from "next/image"
import styles from "../../styles/Home.module.css"

export default function Projects() {
  return (
    <section className={styles.mainContainer}>
      <h1 className={styles.title}>My Projects</h1>

      <Image
        src="/images/project1.png"
        alt="Project 1"
        width={400}
        height={250}
        className={styles.projectImage}
      />

      <p className={styles.paragraph}>
        This portfolio website was built using Next.js, CSS Modules, and server-side rendering.
      </p>
    </section>
  )
}
