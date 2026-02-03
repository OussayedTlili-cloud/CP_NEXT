import Image from "next/image"
import styles from "../styles/Home.module.css"

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      <h1 className={styles.title}>My Portfolio</h1>

      <Image
        src="/images/profile.jpg"
        alt="Profile"
        width={200}
        height={200}
        className={styles.image}
      />

      <p className={styles.paragraph}>
        Welcome to my portfolio website. Here you can see my projects and contact me.
      </p>
    </main>
  )
}
