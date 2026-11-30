import loading from "../assets/loading-gif-png-5.gif";
import styles from "./Boton.module.css";

export default function Cargando() {
  return <img className={styles.loading} src={loading} alt="loading" />;
}
