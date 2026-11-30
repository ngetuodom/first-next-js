import Link from "next/link";
import styles from "./Navbar.module.css";
import { posts } from "@/data/posts";
export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.link}>Home</Link>
      <Link href="/about" className={styles.link}>About</Link>
      {posts.map((post) => (
        <Link href={`/blog/${post.slug}`} className={styles.link} key={post.slug}>
          {post.title}
        </Link>
      ))}
      <Link href="/contact" className={styles.link}>Contact</Link>
    </nav>
  );
}