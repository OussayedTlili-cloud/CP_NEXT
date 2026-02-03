import styles from "../../styles/Home.module.css"

export default function Contact() {
  return (
    <section className={styles.mainContainer}>
      <h1 className={styles.title}>Contact</h1>
      <p className={styles.paragraph}>
        Email: myemail@example.com
      </p>
      <p className={styles.paragraph}>
        You can also reach me on LinkedIn or GitHub.
      </p>
    </section>
  )
}
