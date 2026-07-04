"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";

export default function Tarea1() {
  const [contador, setContador] = useState<number>(0);
  const [mensaje, setMensaje] = useState<string>("");

  const incrementar = (): void => {
    setContador(contador + 1);
    setMensaje("");
  };

  const decrementar = (): void => {
    if (contador === 0) {
      setMensaje("El contador no puede ser negativo.");
      return;
    }

    setContador(contador - 1);
    setMensaje("");
  };

  const reiniciar = (): void => {
    setContador(0);
    setMensaje("");
  };

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.contadorCard}>
        <h2>Contador con TypeScript</h2>

        <div className={styles.contadorValor}>{contador}</div>

        <div className={styles.contadorBotones}>
          <button onClick={decrementar}>Decrementar</button>
          <button onClick={incrementar}>Incrementar</button>
        </div>

        <button className={styles.reiniciarContador} onClick={reiniciar}>
          Reiniciar
        </button>

        {mensaje && <p className={styles.contadorMensaje}>{mensaje}</p>}
      </section>
    </main>
  );
}