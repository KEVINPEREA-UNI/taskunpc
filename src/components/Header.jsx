function Header({ totalPendientes }) {
  return (
    <header style={{ backgroundColor: "#1a1a2e", color: "white", padding: "16px 24px", marginBottom: "24px" }}>
      <h1>TaskUPC — Mi Gestor Académico</h1>
      <p>Tareas pendientes: {totalPendientes}</p>
    </header>
  );
}

export default Header;