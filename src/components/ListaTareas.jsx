import { useState } from "react";
import { useTareas } from "../context/TareasContext";
import TareaCard from "./TareaCard";

function ListaTareas() {
  const { tareas } = useTareas();
  const [filtro, setFiltro] = useState("todas");

  const tareasFiltradas = tareas.filter(t => {
    if (filtro === "pendientes") return !t.completada;
    if (filtro === "completadas") return t.completada;
    return true;
  });

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <button onClick={() => setFiltro("todas")} style={{ marginRight: "8px" }}>Todas</button>
        <button onClick={() => setFiltro("pendientes")} style={{ marginRight: "8px" }}>Pendientes</button>
        <button onClick={() => setFiltro("completadas")}>Completadas</button>
      </div>
      {tareasFiltradas.map(tarea => (
        <TareaCard key={tarea.id} {...tarea} />
      ))}
    </div>
  );
}

export default ListaTareas;