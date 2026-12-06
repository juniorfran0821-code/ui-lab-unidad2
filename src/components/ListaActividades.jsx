import ActividadCard from "./ActividadCard.jsx";
import { useAppState } from "../context/AppStateContext.jsx";

export default function ListaActividades({ actividades }) {
  const { completadas, completarActividad } = useAppState();

  if (!actividades.length) {
    return <p className="notice">No hay actividades para este filtro.</p>;
  }

  return (
    <div className="two-col">
      {actividades.map((actividad) => {
        const completada = completadas.includes(actividad.id);
        return (
          <ActividadCard
            key={actividad.id}
            titulo={actividad.titulo}
            descripcion={actividad.descripcion}
            dificultad={actividad.dificultad}
            completada={completada}
          >
            <button
              type="button"
              disabled={completada}
              aria-label={
                completada
                  ? `${actividad.titulo}: completada`
                  : `Marcar completada: ${actividad.titulo}`
              }
              onClick={() => completarActividad(actividad.id, actividad.titulo)}
            >
              {completada ? "Completada" : "Marcar completada"}
            </button>
          </ActividadCard>
        );
      })}
    </div>
  );
}
