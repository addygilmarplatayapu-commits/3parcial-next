import Image from "next/image";
import styles from "./page.module.css";

export default function Page() {
  const ejercicios = [
    {
      img: "/img/puxada.jpg",
      nombre: "Puxada frontal",
      detalle: "3 series x 12 repeticiones",
    },
    {
      img: "/img/remada-curvada.jpg",
      nombre: "Remada curvada",
      detalle: "3 series x 12 repeticiones",
    },
    {
      img: "/img/remada-unilateral.jpg",
      nombre: "Remada unilateral",
      detalle: "3 series x 12 repeticiones",
    },
    {
      img: "/img/levantamento.jpg",
      nombre: "Levantamiento terra",
      detalle: "3 series x 12 repeticiones",
    },
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ejercicios</h2>

      <div className={styles.list}>
        {ejercicios.map((e, i) => (
          <div className={styles.card} key={i}>
            <Image
              src={e.img}
              alt={e.nombre}
              width={80}
              height={80}
              className={styles.img}
            />
            <div className={styles.info}>
              <h3>{e.nombre}</h3>
              <p>{e.detalle}</p>
            </div>

            <span className={styles.arrow}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}