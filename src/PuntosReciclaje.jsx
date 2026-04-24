import { useState } from "react";
import PageHeader from "./PageHeader";

const allPoints = [
  { id: 1, name: "Punto Verde Centro", address: "Calle 26 # 13-19, La Candelaria", distance: "0.4 km", open: true, hours: "Lun - Dom: 7:00 AM - 7:00 PM", materials: ["Plástico", "Vidrio", "Papel"], rating: 4.8, phone: "601 234 5678" },
  { id: 2, name: "EcoPunto Norte", address: "Cra 7 # 67-45, Chapinero", distance: "1.2 km", open: true, hours: "Lun - Sáb: 8:00 AM - 6:00 PM", materials: ["Papel", "Cartón", "Metal"], rating: 4.5, phone: "601 345 6789" },
  { id: 3, name: "Supermercado Verde", address: "Av. 19 # 103-20, Usaquén", distance: "2.1 km", open: true, hours: "Lun - Dom: 8:00 AM - 9:00 PM", materials: ["Plástico", "Vidrio", "Metal", "Papel"], rating: 4.6, phone: "601 456 7890" },
  { id: 4, name: "EcoPunto Sur", address: "Cra 30 # 3-50, Puente Aranda", distance: "3.5 km", open: false, hours: "Lun - Vie: 7:00 AM - 5:00 PM", materials: ["Metal", "Electrónicos"], rating: 4.2, phone: "601 567 8901" },
  { id: 5, name: "Centro Verde Kennedy", address: "Av. 1 de Mayo # 50-30, Kennedy", distance: "4.8 km", open: true, hours: "Mar - Dom: 9:00 AM - 6:00 PM", materials: ["Plástico", "Papel", "Vidrio", "Orgánico"], rating: 4.7, phone: "601 678 9012" },
  { id: 6, name: "Eco Hub Suba", address: "Cra 91 # 147-27, Suba", distance: "6.2 km", open: false, hours: "Lun - Sáb: 8:00 AM - 5:00 PM", materials: ["Papel", "Metal", "Vidrio"], rating: 4.3, phone: "601 789 0123" },
];

const materialColors = {
  "Plástico": "#2d7a4f", "Vidrio": "#3a9c63", "Papel": "#6b7280",
  "Cartón": "#92400e", "Metal": "#f0b429", "Orgánico": "#22c55e", "Electrónicos": "#2563eb"
};

export default function PuntosReciclaje() {
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([1, 3]);

  const filtered = allPoints.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase());
    const matchOpen = filterOpen === "Todos" || (filterOpen === "Abiertos" ? p.open : !p.open);
    return matchSearch && matchOpen;
  });

  const toggleFav = (id) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);

  return (
    <>
      <PageHeader title="Puntos de Reciclaje" subtitle="Encuentra centros de reciclaje cercanos" icon="📍" />
      <div className="page-content">
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginBottom: 20 }}>
          <div className="stat-card green">
            <div className="stat-label">Puntos disponibles</div>
            <div className="stat-value">{allPoints.filter(p => p.open).length}</div>
            <div className="stat-change">abiertos ahora</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Más cercano</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>0.4 km</div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>Punto Verde Centro</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-label">Favoritos</div>
            <div className="stat-value">{favorites.length}</div>
            <div className="stat-change">guardados</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          <div style={{ flex: "0 0 380px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <div className="search-wrapper" style={{ flex: 1 }}>
                <span className="search-icon">🔍</span>
                <input className="form-input search-input" placeholder="Buscar punto de reciclaje..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>
            <div className="tab-row" style={{ margin: 0 }}>
              {["Todos", "Abiertos", "Cerrados"].map(f => (
                <button key={f} className={`tab-btn ${filterOpen === f ? "active" : ""}`} onClick={() => setFilterOpen(f)}>{f}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 520, overflowY: "auto", paddingRight: 4 }}>
              {filtered.length === 0 ? (
                <div className="empty-state"><div className="empty-state-icon">📍</div><div className="empty-state-text">Sin resultados</div></div>
              ) : filtered.map(p => (
                <div
                  key={p.id}
                  className="map-point-card"
                  style={{ cursor: "pointer", borderColor: selected === p.id ? "var(--green-main)" : "var(--gray-200)", boxShadow: selected === p.id ? "var(--shadow-green)" : "" }}
                  onClick={() => setSelected(p.id)}
                >
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: p.open ? "var(--green-pale)" : "var(--gray-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📍</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: "var(--gray-800)" }}>{p.name}</span>
                      <span className={`badge ${p.open ? "badge-success" : "badge-gray"}`}>{p.open ? "Abierto" : "Cerrado"}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 2 }}>{p.address}</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                      {p.materials.slice(0, 3).map(m => (
                        <span key={m} style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 999, background: `${materialColors[m]}20`, color: materialColors[m] }}>{m}</span>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 12, color: "var(--gray-500)" }}>
                      <span>⭐ {p.rating}</span>
                      <span>📍 {p.distance}</span>
                    </div>
                  </div>
                  <button
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, flexShrink: 0 }}
                    onClick={e => { e.stopPropagation(); toggleFav(p.id); }}
                  >
                    {favorites.includes(p.id) ? "❤️" : "🤍"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {selected ? (
              (() => {
                const p = allPoints.find(x => x.id === selected);
                return (
                  <div className="card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                      <div>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800, color: "var(--gray-800)" }}>{p.name}</div>
                        <div style={{ fontSize: 14, color: "var(--gray-500)", marginTop: 2 }}>{p.address}</div>
                      </div>
                      <span className={`badge ${p.open ? "badge-success" : "badge-gray"}`} style={{ fontSize: 13, padding: "5px 12px" }}>{p.open ? "🟢 Abierto" : "⚪ Cerrado"}</span>
                    </div>
                    <div style={{ background: "var(--gray-100)", borderRadius: "var(--radius-lg)", height: 200, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, fontSize: 48 }}>🗺️</div>
                    <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
                      <div style={{ background: "var(--gray-50)", borderRadius: "var(--radius-md)", padding: "12px 16px" }}>
                        <div style={{ fontSize: 11, color: "var(--gray-500)", fontWeight: 600, marginBottom: 4 }}>HORARIO</div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{p.hours}</div>
                      </div>
                      <div style={{ background: "var(--gray-50)", borderRadius: "var(--radius-md)", padding: "12px 16px" }}>
                        <div style={{ fontSize: 11, color: "var(--gray-500)", fontWeight: 600, marginBottom: 4 }}>TELÉFONO</div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{p.phone}</div>
                      </div>
                    </div>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 12, color: "var(--gray-500)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase" }}>Materiales aceptados</div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {p.materials.map(m => (
                          <span key={m} style={{ fontSize: 13, fontWeight: 600, padding: "5px 14px", borderRadius: 999, background: `${materialColors[m]}20`, color: materialColors[m] }}>{m}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button className="btn btn-primary" style={{ flex: 1 }}>🧭 Cómo llegar</button>
                      <button className="btn btn-outline btn-icon" onClick={() => toggleFav(p.id)}>{favorites.includes(p.id) ? "❤️" : "🤍"}</button>
                      <button className="btn btn-outline" onClick={() => setSelected(null)}>✕ Cerrar</button>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="card" style={{ height: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🗺️</div>
                <h3 style={{ fontFamily: "var(--font-display)", color: "var(--gray-700)", marginBottom: 8 }}>Selecciona un punto</h3>
                <p style={{ fontSize: 14, color: "var(--gray-400)" }}>Haz clic en cualquier punto de reciclaje para ver su detalle</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}