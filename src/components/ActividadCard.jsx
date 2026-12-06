export default function ActividadCard({
  titulo,
  descripcion,
  dificultad,
  completada,
  children,
}) {
  return (
    <article className="course-card">
      <span className="tag">{dificultad}</span>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <p>
        <strong>Estado:</strong> {completada ? "Completada" : "Pendiente"}
      </p>
      <div className="course-body">{children}</div>
    </article>
  );
}
