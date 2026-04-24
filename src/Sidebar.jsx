export default function Sidebar({ currentPage, onNavigate }) {
  const navItems = [
    { id: "dashboard", icon: "🏠", label: "Inicio" },
    { id: "entregas", icon: "📦", label: "Entregas" },
    { id: "clasificador", icon: "📷", label: "Clasificador IA" },
    { id: "recompensas", icon: "🎁", label: "Recompensas" },
    { id: "puntos", icon: "⭐", label: "Mis Puntos" },
    { id: "puntos-reciclaje", icon: "📍", label: "Puntos de Reciclaje" },
    { id: "impacto", icon: "🌿", label: "Impacto Ambiental" },
  ];

  const bottomItems = [
    { id: "usuarios", icon: "👤", label: "Usuarios" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">♻️</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-btn ${currentPage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
            title={item.label}
          >
            <span>{item.icon}</span>
            <span className="tooltip">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-btn ${currentPage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
            title={item.label}
          >
            <span>{item.icon}</span>
            <span className="tooltip">{item.label}</span>
          </button>
        ))}
        <button className="sidebar-btn" title="Cerrar sesión" style={{ marginTop: 8 }}>
          <span>🚪</span>
          <span className="tooltip">Salir</span>
        </button>
      </div>
    </aside>
  );
}