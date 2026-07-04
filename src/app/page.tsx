import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.menu}>
        <h1>Guía 2 - Diseño y Programación de Software Multiplataforma</h1>
        <p>Selecciona el ejercicio que deseas visualizar.</p>

        <div className={styles.cards}>
          <Link href="/ejercicio1" className={styles.card}>
            <span>Ejercicio 1</span>
            <strong>Hola Mundo — JSX Básico con TypeScript</strong>
          </Link>

          <Link href="/ejercicio2" className={styles.card}>
            <span>Ejercicio 2</span>
            <strong>Equipos de Fútbol — Interfaces y Listas</strong>
          </Link>

          <Link href="/ejercicio3" className={styles.card}>
            <span>Ejercicio 3</span>
            <strong>Calculadora — useState Tipado y Manejo de Eventos</strong>
          </Link>

          <Link href="/ejercicio4" className={styles.card}>
            <span>Ejercicio 4</span>
            <strong>Tabla de Multiplicar — useState Múltiple y Array Dinámico</strong>
          </Link>

          <Link href="/tarea1" className={styles.card}>
            <span>Tarea 1</span>
            <strong>Contador con TypeScript</strong>
          </Link>

          <Link href="/tarea2" className={styles.card}>
            <span>Tarea 2</span>
            <strong>Conversor de temperaturas tipado</strong>
          </Link>

          <Link href="/tarea3" className={styles.card}>
            <span>Tarea 3</span>
            <strong>Formulario de login tipado</strong>
          </Link>

        </div>
      </section>
    </main>
  );
}