import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTareas } from "../context/TareasContext";

function NuevaTarea() {
  const { agregarTarea } = useTareas();
  const navigate = useNavigate();
  const [form, setForm] = useState({ titulo: "", materia: "", fecha: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    agregarTarea(form);
    navigate("/");
  }

  return (
    <div style={{ padding: "24px" }}>
      <h2>Nueva Tarea</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label>Título:</label><br />
          <input name="titulo" value={form.titulo} onChange={handleChange} required style={{ width: "100%", padding: "8px" }} />
        </div>
        <div style={{ marginBottom: "12px" }}>
          <label>Materia:</label><br />
          <input name="materia" value={form.materia} onChange={handleChange} required style={{ width: "100%", padding: "8px" }} />
        </div>
        <div style={{ marginBottom: "12px" }}>
          <label>Fecha:</label><br />
          <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required style={{ width: "100%", padding: "8px" }} />
        </div>
        <button type="submit">Agregar Tarea</button>
        <button type="button" onClick={() => navigate("/")} style={{ marginLeft: "8px" }}>Cancelar</button>
      </form>
    </div>
  );
}

export default NuevaTarea;