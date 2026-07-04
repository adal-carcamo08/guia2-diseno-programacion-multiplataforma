"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import styles from "../page.module.css";

export default function Ejercicio4() {
  const [numero, setNumero] = useState<number>(1);
  const [limite, setLimite] = useState<number>(10);
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = (): void => {
    const resultado = Array.from(
      { length: limite },
      (_, i) => `${numero} x ${i + 1} = ${numero * (i + 1)}`
    );

    setTabla(resultado);
  };

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.tablaMultiplicar}>
        <h2>Tabla de Multiplicar</h2>

        <label>
          Número:
          <input
            type="number"
            value={numero}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNumero(parseInt(e.target.value) || 1)
            }
          />
        </label>

        <label>
          Límite:
          <input
            type="number"
            value={limite}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setLimite(parseInt(e.target.value) || 10)
            }
          />
        </label>

        <button onClick={generarTabla}>Generar Tabla</button>

        <ul>
          {tabla.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}