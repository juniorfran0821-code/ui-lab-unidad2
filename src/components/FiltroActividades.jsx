const opciones = ["Todas", "Pendientes", "Completadas"];

export default function FiltroActividades({ filtro, onCambiarFiltro }) {
  return (
    <div className="button-row" role="group" aria-label="Filtrar actividades">
      {opciones.map((opcion) => (
        <button
          key={opcion}
          type="button"
          className={filtro === opcion ? undefined : "secondary"}
          aria-pressed={filtro === opcion}
          onClick={() => onCambiarFiltro(opcion)}
        >
          {opcion}
        </button>
      ))}
    </div>
  );
}
