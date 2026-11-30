import Link from "next/link";
import styles from "../../components/Navbar.module.css";
export default function NotFound() {
  return (
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, this page doesn't exist.</p>
      <Link href="/" className={styles.link}>
        Go back home
      </Link>
    </main>
  );
}