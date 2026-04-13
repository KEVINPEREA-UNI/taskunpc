import { Routes, Route, useNavigate } from "react-router-dom";
import { useTareas } from "./context/TareasContext";
import Header from "./components/Header";
import ListaTareas from "./components/ListaTareas";
import NuevaTarea from "./pages/NuevaTarea";
import DetalleTarea from "./pages/DetalleTarea";

function Inicio() {
  const { tareas } = useTareas();
  const pendientes = tareas.filter(t => !t.completada).length;
  const navigate = useNavigate();

  return (
    <div>
      <Header totalPendientes={pendientes} />
      <div style={{ padding: "0 24px" }}>
        <button onClick={() => navigate("/nueva")} style={{ marginBottom: "16px", padding: "8px 16px" }}>
          + Nueva Tarea
        </button>
        <ListaTareas />
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/nueva" element={<NuevaTarea />} />
      <Route path="/tarea/:id" element={<DetalleTarea />} />
    </Routes>
  );
}

export default App;