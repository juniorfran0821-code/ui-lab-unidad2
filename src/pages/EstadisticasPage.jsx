import PageFrame from "../components/PageFrame.jsx";
import DemoSection from "../components/DemoSection.jsx";
import ResumenActividades from "../components/ResumenActividades.jsx";
import { useAppState } from "../context/AppStateContext.jsx";
import { actividades } from "../data/actividades.js";

export default function EstadisticasPage() {
  const { completadas } = useAppState();
  const total = actividades.length;
  const hechas = completadas.length;
  const pendientes = total - hechas;
  const porcentaje = total ? Math.round((hechas / total) * 100) : 0;

  return (
    <PageFrame
      etiqueta="Profundización · Estadísticas"
      titulo="Progreso de actividades"
      resumen="Pendientes, completadas y porcentaje de avance calculados desde el estado global."
      explicacion="Esta vista reutiliza PageFrame, DemoSection y ResumenActividades, y lee el mismo Context API que /retos, por lo que no duplica datos."
    >
      <DemoSection
        numero="15"
        titulo="Avance general"
        objetivo="Completa actividades en /retos y regresa para ver el gráfico actualizado."
        archivos="src/pages/EstadisticasPage.jsx + src/components/ResumenActividades.jsx"
      >
        <div className="stack">
          <ResumenActividades total={total} visibles={total} filtro="Todas" />
          <div className="stat">
            Avance: <strong>{porcentaje}%</strong>
          </div>
          <div
            className="barra"
            role="progressbar"
            aria-label="Porcentaje de actividades completadas"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={porcentaje}
          >
            <div
              className="barra-relleno"
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <p className="hint">
            Pendientes: {pendientes} · Completadas: {hechas} · Total: {total}
          </p>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
