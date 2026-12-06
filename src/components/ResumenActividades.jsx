import { useSyncExternalStore } from "react";
import { useAppState } from "../context/AppStateContext.jsx";
import { puntuacionStore } from "../lib/observableStore.js";

export default function ResumenActividades({ total, visibles, filtro }) {
  const { completadas } = useAppState();
  const { puntos } = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot,
  );

  return (
    <div className="info-strip" role="status" aria-live="polite">
      <span>
        <b>Filtro</b> {filtro}
      </span>
      <span>
        <b>Mostradas</b> {visibles} de {total}
      </span>
      <span>
        <b>Completadas</b> {completadas.length}
      </span>
      <span>
        <b>Pendientes</b> {total - completadas.length}
      </span>
      <span>
        <b>Puntuación</b> {puntos}
      </span>
    </div>
  );
}
