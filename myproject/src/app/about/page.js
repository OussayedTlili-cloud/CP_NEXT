import styles from "../../styles/Home.module.css"

export default function About() {
  return (
    <section className={styles.mainContainer}>
      <h1 className={styles.title}>About Me</h1>
      <p className={styles.paragraph}>
        I am a web developer with experience in React and Next.js.
        I love building clean and functional web applications.
      </p>
    </section>
  )
}
