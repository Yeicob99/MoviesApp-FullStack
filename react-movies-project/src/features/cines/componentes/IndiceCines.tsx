import { useNavigate } from "react-router";
import Boton from "../../../componentes/Boton";

export default function IndiceCines() {
  const navigate = useNavigate();
  return (
    <>
      <h3>Actores</h3>;
      <Boton onClick={() => navigate("/cines/crear")}>Crear Genero</Boton>
    </>
  );
}
