import { useEffect, useState } from "react";
import PageFrame from "../components/PageFrame.jsx";
import DemoSection from "../components/DemoSection.jsx";
import FiltroActividades from "../components/FiltroActividades.jsx";
import ListaActividades from "../components/ListaActividades.jsx";
import ResumenActividades from "../components/ResumenActividades.jsx";
import { useAppState } from "../context/AppStateContext.jsx";
import { actividades } from "../data/actividades.js";
import { escucharNotificaciones } from "../lib/eventBus.js";

export default function RetosPage() {
  const { completadas } = useAppState();
  const [filtro, setFiltro] = useState("Todas");
  const [ultimaNotificacion, setUltimaNotificacion] = useState(
    "Sin notificaciones todavía.",
  );

  useEffect(() => escucharNotificaciones(setUltimaNotificacion), []);

  const visibles = actividades.filter((actividad) => {
    const completada = completadas.includes(actividad.id);
    if (filtro === "Pendientes") return !completada;
    if (filtro === "Completadas") return completada;
    return true;
  });

  return (
    <PageFrame
      etiqueta="Ampliación · Caso práctico"
      titulo="Seguimiento de actividades"
      resumen="Filtra las actividades académicas y márcalas como completadas."
      explicacion="El filtro vive en esta vista y se comparte con la lista y el resumen mediante lifting state. Las actividades completadas se guardan en Context API; al completar una se emite un evento y se actualiza el store de puntuación."
    >
      <DemoSection
        numero="14"
        titulo="Actividades académicas"
        objetivo="Filtra, completa una actividad y observa el resumen, el menú lateral y la notificación."
        archivos="src/pages/RetosPage.jsx + src/components/ + src/context/AppStateContext.jsx"
      >
        <div className="stack">
          <FiltroActividades filtro={filtro} onCambiarFiltro={setFiltro} />
          <ResumenActividades
            total={actividades.length}
            visibles={visibles.length}
            filtro={filtro}
          />
          <ListaActividades actividades={visibles} />
          <div className="console-panel" aria-live="polite">
            <strong>Última notificación</strong>
            <p>{ultimaNotificacion}</p>
          </div>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
