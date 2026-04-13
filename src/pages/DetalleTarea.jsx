import { useParams, useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";

function DetalleTarea() {
  const { id } = useParams();
  const { tareas, eliminarTarea } = useTareas();
  const navigate = useNavigate();

  const tarea = tareas.find(t => t.id === Number(id));

  if (!tarea) return <p style={{ padding: "24px" }}>Tarea no encontrada.</p>;

  function handleEliminar() {
    eliminarTarea(tarea.id);
    navigate("/");
  }

  return (
    <div style={{ padding: "24px" }}>
      <h2>{tarea.titulo}</h2>
      <p>Materia: {tarea.materia}</p>
      <p>Fecha: {tarea.fecha}</p>
      <p>Estado: {tarea.completada ? "✅ Completada" : "⏳ Pendiente"}</p>
      <button onClick={handleEliminar} style={{ backgroundColor: "#e74c3c", color: "white", padding: "8px 16px", border: "none", borderRadius: "4px" }}>
        Eliminar tarea
      </button>
      <button onClick={() => navigate("/")} style={{ marginLeft: "8px", padding: "8px 16px" }}>
        Volver
      </button>
    </div>
  );
}

export default DetalleTarea;