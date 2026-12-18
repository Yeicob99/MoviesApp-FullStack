import { useForm, type SubmitHandler } from "react-hook-form";
import type ActorCreacion from "./modelos/ActorCreacion.model";

export default function FormularioActor(props: FormularioActorProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<ActorCreacion>({
    defaultValues: props.modelo ?? { nombre: "" },
  });

  return (
    <form onSubmit={handleSubmit(props.onSubmit)}>
      <div className="form-group">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          autoComplete="off"
          className="form-control"
          {...register("nombre")}
        />
        {errors.nombre && <p>{errors.nombre.message}</p>}
      </div>
    </form>
  );
}

interface FormularioActorProps {
  modelo?: ActorCreacion;
  onSubmit: SubmitHandler<ActorCreacion>;
}
