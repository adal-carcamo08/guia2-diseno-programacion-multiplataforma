"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import styles from "../page.module.css";

interface LoginForm {
  correo: string;
  password: string;
  recordar: boolean;
}

interface MensajeLogin {
  tipo: "exito" | "error";
  texto: string;
}

export default function Tarea3() {
  const [formulario, setFormulario] = useState<LoginForm>({
    correo: "",
    password: "",
    recordar: false,
  });

  const [mensaje, setMensaje] = useState<MensajeLogin | null>(null);

  const manejarCambio = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value, type, checked } = e.target;

    setFormulario({
      ...formulario,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validarFormulario = (): boolean => {
    if (!formulario.correo || !formulario.password) {
      setMensaje({
        tipo: "error",
        texto: "Debe completar todos los campos.",
      });
      return false;
    }

    if (!formulario.correo.includes("@")) {
      setMensaje({
        tipo: "error",
        texto: "Debe ingresar un correo electrónico válido.",
      });
      return false;
    }

    if (formulario.password.length < 6) {
      setMensaje({
        tipo: "error",
        texto: "La contraseña debe tener al menos 6 caracteres.",
      });
      return false;
    }

    return true;
  };

  const iniciarSesion = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    setMensaje({
      tipo: "exito",
      texto: `Bienvenido ${formulario.correo}. Inicio de sesión validado correctamente.`,
    });
  };

  const limpiarFormulario = (): void => {
    setFormulario({
      correo: "",
      password: "",
      recordar: false,
    });

    setMensaje(null);
  };

  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <section className={styles.loginCard}>
        <h2>Formulario de Login Tipado</h2>

        <form onSubmit={iniciarSesion}>
          <label>
            Correo electrónico:
            <input
              type="email"
              name="correo"
              placeholder="ejemplo@correo.com"
              value={formulario.correo}
              onChange={manejarCambio}
            />
          </label>

          <label>
            Contraseña:
            <input
              type="password"
              name="password"
              placeholder="Ingrese su contraseña"
              value={formulario.password}
              onChange={manejarCambio}
            />
          </label>

          <label className={styles.loginCheckbox}>
            <input
              type="checkbox"
              name="recordar"
              checked={formulario.recordar}
              onChange={manejarCambio}
            />
            Recordar sesión
          </label>

          <button type="submit">Iniciar sesión</button>

          <button
            type="button"
            className={styles.limpiarLogin}
            onClick={limpiarFormulario}
          >
            Limpiar
          </button>
        </form>

        {mensaje && (
          <p
            className={
              mensaje.tipo === "exito"
                ? styles.loginExito
                : styles.loginError
            }
          >
            {mensaje.texto}
          </p>
        )}
      </section>
    </main>
  );
}