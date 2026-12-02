import { NavLink } from "react-router";
import Boton from "../../../componentes/Boton";

export default function CrearGenero() {
  return (
    <>
      <h3>Crear Género</h3>
      <form>
        <div className="form-group">
          <label htmlFor="nombre">Nombre</label>
          <input autoComplete="off" className="form-control" />
        </div>
        <div className="mt-2">
          <Boton onClick={() => {}}>Enviar</Boton>
          <NavLink to="/generos" className="btn btn-secondary ms-2">
            Cancelar{" "}
          </NavLink>
        </div>
      </form>
    </>
  );
}
