import Head from "next/head";
import Link from "next/link";
import pill from "../pill-link/pill-link.module.css";
import styles from "./under-construction.module.css";

// Página provisória para seções que ainda vão existir (Blog, Livros).
export function UnderConstruction({ title, icon, children }) {
  return (
    <>
      <Head>
        <title>{`${title} | João Pedro`}</title>
      </Head>
      <style jsx global>{`
        html,
        body {
          height: 100%;
        }
        body {
          margin: 0;
          background: #272221;
        }
      `}</style>

      <main className={styles.page}>
        <div className={styles.icon}>{icon}</div>
        <p className={styles.badge}>Em construção</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{children}</p>
        <Link href="/" className={pill.pill}>
          <svg
            className={pill.icon}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          <span>Voltar pro portfólio</span>
        </Link>
      </main>
    </>
  );
}
