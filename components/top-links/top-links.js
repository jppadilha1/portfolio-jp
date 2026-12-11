import Link from "next/link";
import { PencilIcon } from "../icons/pencil.js";
import { BookIcon } from "../icons/book.js";
import pill from "../pill-link/pill-link.module.css";
import styles from "./top-links.module.css";

export function TopLinks() {
  return (
    <nav className={styles.links} aria-label="Outras páginas">
      <Link href="/blog" className={pill.pill}>
        <PencilIcon className={pill.icon} />
        <span>Blog</span>
      </Link>
      <Link href="/livros" className={pill.pill}>
        <BookIcon className={pill.icon} />
        <span>Livros</span>
      </Link>
    </nav>
  );
}
