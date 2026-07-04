"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import styles from "../page.module.css";

type Operacion = "suma" | "resta" | "multi" | "div" | "pot" | "raiz";

const simbolos: Record<Operacion, string> = {
  suma: "+",
  resta: "-",
  multi: "×",
  div: "÷",
  pot: "^",
  raiz: "√",
};

export default function Ejercicio3() {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [historial, setHistorial] = useState<string[]>([]);

  const calcular = (op: Operacion): void => {
    setError(null);
    setResultado(null);

    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || (isNaN(b) && op !== "raiz")) {
      setError("Ingrese números válidos");
      return;
    }

    if (op === "div" && b === 0) {
      setError("Error: División por cero no permitida");
      return;
    }

    if (op === "raiz" && a < 0) {
      setError("Error: Raíz de número negativo");
      return;
    }

    const resultados: Record<Operacion, number> = {
      suma: a + b,
      resta: a - b,
      multi: a * b,
      div: a / b,
      pot: Math.pow(a, b),
      raiz: Math.sqrt(a),
    };

    const calculo = Math.round(resultados[op] * 1e10) / 1e10;
    const textoResultado = String(calculo);

    setResultado(textoResultado);

    const operacionTexto =
      op === "raiz"
        ? `${simbolos[op]}${a} = ${textoResultado}`
        : `${a} ${simbolos[op]} ${b} = ${textoResultado}`;

    setHistorial((historialActual) => [operacionTexto, ...historialActual]);
  };

  const limpiar = (): void => {
    setNum1("");
    setNum2("");
    setResultado(null);
    setError(null);
  };

  const borrarHistorial = (): void => {
    setHistorial([]);
  };

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.calculadora}>
        <h2>Calculadora con Historial</h2>

        <input
          type="number"
          placeholder="Primer número"
          value={num1}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setNum1(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Segundo número"
          value={num2}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setNum2(e.target.value)
          }
        />

        <div className={styles.botonesCalculadora}>
          {(["suma", "resta", "multi", "div", "pot", "raiz"] as Operacion[]).map(
            (op) => (
              <button key={op} onClick={() => calcular(op)}>
                {op}
              </button>
            )
          )}
        </div>

        <button className={styles.limpiar} onClick={limpiar}>
          Limpiar
        </button>

        {resultado !== null && (
          <p className={styles.resultado}>Resultado: {resultado}</p>
        )}

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.historialHeader}>
          <h3>Historial de operaciones</h3>

          <button onClick={borrarHistorial}>Borrar historial</button>
        </div>

        {historial.length > 0 ? (
          <ul className={styles.historialLista}>
            {historial.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.sinHistorial}>
            Aún no hay operaciones realizadas.
          </p>
        )}
      </section>
    </main>
  );
}