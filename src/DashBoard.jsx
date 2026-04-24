import PageHeader from "./PageHeader";
import BarChart from "./BarChart";

const chartData = [
  { label: "1 may", value: 28 },
  { label: "2 may", value: 35 },
  { label: "3 may", value: 52 },
  { label: "4 may", value: 45 },
  { label: "5 may", value: 73, highlight: true },
  { label: "6 may", value: 48 },
  { label: "7 may", value: 38 },
];

const recentDeliveries = [
  { icon: "🧴", name: "Botella de plástico (PET)", place: "Punto Verde Centro", date: "20 May 2024", kg: 2.25, pts: 120, status: "Validada" },
  { icon: "📦", name: "Cartón", place: "EcoPunto Norte", date: "18 May 2024", kg: 3.80, pts: 80, status: "Validada" },
  { icon: "🍾", name: "Vidrio", place: "Punto Verde Centro", date: "15 May 2024", kg: 1.60, pts: 60, status: "Validada" },
  { icon: "🥫", name: "Latas de aluminio", place: "EcoPunto Sur", date: "12 May 2024", kg: 1.20, pts: 40, status: "Pendiente" },
];

const rewards = [
  { icon: "%", bg: "#2d7a4f", title: "10% de descuento en toda la tienda", store: "SuperMercado Verde", pts: 1000 },
  { icon: "$", bg: "#f0b429", title: "Bono $5.000 en compras mayores de $30.000", store: "SuperMercado Verde", pts: 1500 },
  { icon: "🎁", bg: "#2d7a4f", title: "Producto gratis Bebida 500ml", store: "EcoTienda", pts: 1200 },
];

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Bienvenida de vuelta, Ana 🌿" icon="🏠" />
      <div className="page-content">
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
          <div className="stat-card green">
            <div className="stat-label">Total reciclado</div>
            <div className="stat-value">64.5 kg</div>
            <div className="stat-change">↑ 12% vs mes anterior</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-label">Puntos acumulados</div>
            <div className="stat-value">2,560</div>
            <div className="stat-change">⭐ Disponibles para canjear</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">CO₂ evitado</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>8.4 kg</div>
            <div className="stat-change" style={{ color: "var(--gray-400)" }}>Equivale a 1.2 árboles</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Entregas este mes</div>
            <div className="stat-value" style={{ color: "var(--gray-800)" }}>4</div>
            <div className="stat-change" style={{ color: "var(--gray-400)" }}>3 validadas · 1 pendiente</div>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="card-title">
              🌿 Resumen de reciclaje
              <select className="form-select" style={{ marginLeft: "auto", width: "auto", padding: "4px 10px", fontSize: 12 }}>
                <option>Este mes</option>
                <option>Mes anterior</option>
                <option>Este año</option>
              </select>
            </div>
            <BarChart data={chartData} />
          </div>

          <div className="card">
            <div className="card-title">📦 Entregas recientes <a href="#" style={{ marginLeft: "auto", fontSize: 12, color: "var(--green-main)", fontWeight: 600, textDecoration: "none" }}>Ver todas</a></div>
            {recentDeliveries.map((d, i) => (
              <div className="item-row" key={i}>
                <div className="item-icon green" style={{ fontSize: 20 }}>{d.icon}</div>
                <div className="item-info">
                  <div className="item-name">{d.name}</div>
                  <div className="item-meta">{d.place} · {d.date}</div>
                </div>
                <div className="item-right">
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{d.kg} kg</div>
                    <div style={{ color: "var(--green-main)", fontSize: 12, fontWeight: 600 }}>+{d.pts} pts</div>
                  </div>
                  <span className={`badge ${d.status === "Validada" ? "badge-success" : "badge-warning"}`}>{d.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">🎁 Recompensas disponibles <a href="#" style={{ marginLeft: "auto", fontSize: 12, color: "var(--green-main)", fontWeight: 600, textDecoration: "none" }}>Ver todas</a></div>
          <div className="grid-3">
            {rewards.map((r, i) => (
              <div className="reward-card" key={i}>
                <div className="reward-card-header">
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 18 }}>{r.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "var(--gray-800)" }}>{r.title}</div>
                    <div style={{ fontSize: 11, color: "var(--gray-500)" }}>{r.store}</div>
                  </div>
                </div>
                <div className="reward-card-footer">
                  <span style={{ fontWeight: 700, color: "var(--gray-800)" }}>{r.pts.toLocaleString()} pts</span>
                  <button className="btn btn-primary btn-sm">Canjear</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}