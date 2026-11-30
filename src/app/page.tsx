import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (

    <div className={styles.page}>
      <main className={styles.main}>
       <h1>Welcome to My Website</h1>
      <p>This is my first Next.js page.</p>

      <nav>
        <Link href="/about">About</Link>
        {" | "}
        <Link href="/contact">Contact</Link>
        {" | "}
        <Link href="/profile">Profile</Link>
      </nav>
      </main>
    </div>
  );
}
