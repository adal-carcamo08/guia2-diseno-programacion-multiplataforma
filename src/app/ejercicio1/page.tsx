import type { JSX } from "react";
import Link from "next/link";
import styles from "../page.module.css";

const element: JSX.Element = (
  <>
    <h1>Hola, Mundo!</h1>
    <h2>Son las {new Date().toTimeString()}</h2>
  </>
);

export default function Ejercicio1() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.ejercicio1}>
        {element}
      </section>
    </main>
  );
}