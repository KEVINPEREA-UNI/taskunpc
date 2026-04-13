import { useTareas } from "../context/TareasContext";
import { useNavigate } from "react-router-dom";

function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea } = useTareas();
  const navigate = useNavigate();

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "12px",
      opacity: completada ? 0.6 : 1
    }}>
      <h3 style={{ textDecoration: completada ? "line-through" : "none" }}>{titulo}</h3>
      <p>Materia: {materia}</p>
      <p>Fecha: {fecha}</p>
      <p>Estado: {completada ? "✅ Completada" : "⏳ Pendiente"}</p>
      <button onClick={() => toggleTarea(id)}>
        {completada ? "Marcar pendiente" : "Marcar completada"}
      </button>
      <button onClick={() => navigate(`/tarea/${id}`)} style={{ marginLeft: "8px" }}>
        Ver detalle
      </button>
    </div>
  );
}

export default TareaCard;