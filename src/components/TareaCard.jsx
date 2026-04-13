function TareaCard({ titulo, materia, fecha, completada }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", marginBottom: "12px" }}>
      <h3>{titulo}</h3>
      <p>Materia: {materia}</p>
      <p>Fecha: {fecha}</p>
      <p>Estado: {completada ? "✅ Completada" : "⏳ Pendiente"}</p>
    </div>
  );
}

export default TareaCard;