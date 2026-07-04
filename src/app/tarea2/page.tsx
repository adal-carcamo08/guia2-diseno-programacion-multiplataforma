"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import styles from "../page.module.css";

type UnidadTemperatura = "celsius" | "fahrenheit" | "kelvin";

export default function Tarea2() {
  const [temperatura, setTemperatura] = useState<string>("");
  const [unidadOrigen, setUnidadOrigen] = useState<UnidadTemperatura>("celsius");
  const [unidadDestino, setUnidadDestino] = useState<UnidadTemperatura>("fahrenheit");
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  const convertirACelsius = (
    valor: number,
    unidad: UnidadTemperatura
  ): number => {
    if (unidad === "fahrenheit") {
      return (valor - 32) * 5 / 9;
    }

    if (unidad === "kelvin") {
      return valor - 273.15;
    }

    return valor;
  };

  const convertirDesdeCelsius = (
    valor: number,
    unidad: UnidadTemperatura
  ): number => {
    if (unidad === "fahrenheit") {
      return (valor * 9 / 5) + 32;
    }

    if (unidad === "kelvin") {
      return valor + 273.15;
    }

    return valor;
  };

  const obtenerSimbolo = (unidad: UnidadTemperatura): string => {
    const simbolos: Record<UnidadTemperatura, string> = {
      celsius: "°C",
      fahrenheit: "°F",
      kelvin: "K",
    };

    return simbolos[unidad];
  };

  const convertirTemperatura = (): void => {
    setError("");
    setResultado(null);

    const valor = parseFloat(temperatura);

    if (isNaN(valor)) {
      setError("Ingrese una temperatura válida.");
      return;
    }

    if (unidadOrigen === "kelvin" && valor < 0) {
      setError("La temperatura en Kelvin no puede ser negativa.");
      return;
    }

    const valorCelsius = convertirACelsius(valor, unidadOrigen);
    const valorConvertido = convertirDesdeCelsius(valorCelsius, unidadDestino);
    const resultadoRedondeado = Math.round(valorConvertido * 100) / 100;

    setResultado(
      `${valor} ${obtenerSimbolo(unidadOrigen)} = ${resultadoRedondeado} ${obtenerSimbolo(unidadDestino)}`
    );
  };

  const limpiar = (): void => {
    setTemperatura("");
    setResultado(null);
    setError("");
    setUnidadOrigen("celsius");
    setUnidadDestino("fahrenheit");
  };

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.conversorCard}>
        <h2>Conversor de Temperaturas</h2>

        <label>
          Temperatura:
          <input
            type="number"
            placeholder="Ingrese temperatura"
            value={temperatura}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setTemperatura(e.target.value)
            }
          />
        </label>

        <label>
          Convertir de:
          <select
            value={unidadOrigen}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setUnidadOrigen(e.target.value as UnidadTemperatura)
            }
          >
            <option value="celsius">Celsius °C</option>
            <option value="fahrenheit">Fahrenheit °F</option>
            <option value="kelvin">Kelvin K</option>
          </select>
        </label>

        <label>
          Convertir a:
          <select
            value={unidadDestino}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setUnidadDestino(e.target.value as UnidadTemperatura)
            }
          >
            <option value="celsius">Celsius °C</option>
            <option value="fahrenheit">Fahrenheit °F</option>
            <option value="kelvin">Kelvin K</option>
          </select>
        </label>

        <button onClick={convertirTemperatura}>Convertir</button>

        <button className={styles.limpiarConversor} onClick={limpiar}>
          Limpiar
        </button>

        {resultado && <p className={styles.resultado}>{resultado}</p>}

        {error && <p className={styles.error}>{error}</p>}
      </section>
    </main>
  );
}