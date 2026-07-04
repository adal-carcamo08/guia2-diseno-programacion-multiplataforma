import Image from "next/image";
import Link from "next/link";
import styles from "../page.module.css";

interface Jugador {
  id: number;
  nombre: string;
  altura: string;
  peso: string;
  foto: string;
}

interface Equipo {
  id: number;
  nombre: string;
  plantilla: Jugador[];
}

interface EquiposProps {
  equipos: Equipo[];
}

const Equipos = ({ equipos }: EquiposProps) => (
  <section className={styles.equiposFotos}>
    <h1>Mi Aplicación de Fútbol</h1>
    <h2>Equipos con fotografías</h2>

    <div className={styles.gridEquiposFotos}>
      {equipos.map((equipo: Equipo) => (
        <article key={equipo.id} className={styles.equipoCard}>
          <h3>{equipo.nombre}</h3>

          <div className={styles.jugadoresGrid}>
            {equipo.plantilla.map((jugador: Jugador) => (
              <div key={jugador.id} className={styles.jugadorCard}>
                <Image
                  src={jugador.foto}
                  alt={`Foto de ${jugador.nombre}`}
                  width={90}
                  height={90}
                  className={styles.jugadorFoto}
                />

                <h4>{jugador.nombre}</h4>

                <p>
                  Altura: <strong>{jugador.altura}m</strong>
                </p>

                <p>
                  Peso: <strong>{jugador.peso}</strong>
                </p>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

const equiposData: Equipo[] = [
  {
    id: 1,
    nombre: "Real Madrid",
    plantilla: [
      {
        id: 1,
        nombre: "Vinicius Jr.",
        altura: "1.76",
        peso: "73Kg",
        foto: "https://ui-avatars.com/api/?name=Vinicius+Jr&background=003f7f&color=fff&size=128",
      },
      {
        id: 2,
        nombre: "Jude Bellingham",
        altura: "1.86",
        peso: "75Kg",
        foto: "https://ui-avatars.com/api/?name=Jude+Bellingham&background=fdb913&color=001f3f&size=128",
      },
      {
        id: 3,
        nombre: "Kylian Mbappé",
        altura: "1.78",
        peso: "73Kg",
        foto: "https://ui-avatars.com/api/?name=Kylian+Mbappe&background=003f7f&color=fff&size=128",
      },
      {
        id: 4,
        nombre: "Rodrygo",
        altura: "1.74",
        peso: "64Kg",
        foto: "https://ui-avatars.com/api/?name=Rodrygo&background=fdb913&color=001f3f&size=128",
      },
    ],
  },
  {
    id: 2,
    nombre: "Barcelona",
    plantilla: [
      {
        id: 1,
        nombre: "Lamine Yamal",
        altura: "1.80",
        peso: "67Kg",
        foto: "https://ui-avatars.com/api/?name=Lamine+Yamal&background=003f7f&color=fff&size=128",
      },
      {
        id: 2,
        nombre: "Robert Lewandowski",
        altura: "1.85",
        peso: "81Kg",
        foto: "https://ui-avatars.com/api/?name=Robert+Lewandowski&background=fdb913&color=001f3f&size=128",
      },
      {
        id: 3,
        nombre: "Gavi",
        altura: "1.73",
        peso: "68Kg",
        foto: "https://ui-avatars.com/api/?name=Gavi&background=003f7f&color=fff&size=128",
      },
      {
        id: 4,
        nombre: "Pedri",
        altura: "1.74",
        peso: "60Kg",
        foto: "https://ui-avatars.com/api/?name=Pedri&background=fdb913&color=001f3f&size=128",
      },
    ],
  },
  {
    id: 3,
    nombre: "Manchester City",
    plantilla: [
      {
        id: 1,
        nombre: "Erling Haaland",
        altura: "1.94",
        peso: "88Kg",
        foto: "https://ui-avatars.com/api/?name=Erling+Haaland&background=003f7f&color=fff&size=128",
      },
      {
        id: 2,
        nombre: "Kevin De Bruyne",
        altura: "1.81",
        peso: "70Kg",
        foto: "https://ui-avatars.com/api/?name=Kevin+De+Bruyne&background=fdb913&color=001f3f&size=128",
      },
      {
        id: 3,
        nombre: "Phil Foden",
        altura: "1.71",
        peso: "69Kg",
        foto: "https://ui-avatars.com/api/?name=Phil+Foden&background=003f7f&color=fff&size=128",
      },
      {
        id: 4,
        nombre: "Bernardo Silva",
        altura: "1.73",
        peso: "64Kg",
        foto: "https://ui-avatars.com/api/?name=Bernardo+Silva&background=fdb913&color=001f3f&size=128",
      },
    ],
  },
];

export default function Ejercicio2() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Volver al inicio
      </Link>

      <Equipos equipos={equiposData} />
    </main>
  );
}