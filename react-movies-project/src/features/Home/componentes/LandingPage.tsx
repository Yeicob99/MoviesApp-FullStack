import { useState, useEffect } from "react";
import ListadoPeliculas from "../../peliculas/componentes/ListadoPeliculas";
import type Pelicula from "../../peliculas/modelos/pelicula.model";

export default function LandingPage() {
  const [peliculas, setPeliculas] = useState<AppState>({});

  useEffect(() => {
    setTimeout(() => {
      const enCines: Pelicula[] = [
        {
          id: 1,
          titulo: "sonic 3",
          poster:
            "https://img.wikiwand.com/wikipedia/en/thumb/f/f2/Sonic_the_Hedgehog_3_film_poster.jpg/1280px-Sonic_the_Hedgehog_3_film_poster.jpg",
        },
        {
          id: 2,
          titulo: "Jhon Wick",
          poster:
            "https://static1.srcdn.com/wordpress/wp-content/uploads/2024/01/john-wick-franchise-poster.jpg",
        },
      ];

      const proximosEstrenos: Pelicula[] = [
        {
          id: 3,
          titulo: "Avatar 3",
          poster:
            "https://i.etsystatic.com/53789903/r/il/5f3cdc/7515665699/il_794xN.7515665699_tajy.jpg",
        },
      ];

      setPeliculas({ enCines, proximosEstrenos });
    }, 1000);
  }, []);
  return (
    <>
      <h3>En Cines</h3>
      <ListadoPeliculas peliculas={peliculas.enCines} />

      <h3>Próximos Estrenos</h3>
      <ListadoPeliculas peliculas={peliculas.proximosEstrenos} />
    </>
  );
}

interface AppState {
  enCines?: Pelicula[];
  proximosEstrenos?: Pelicula[];
}
