import PageHeader from "./PageHeader";
import LineChart from "./LineChart";
import DonutChart from "./DonutChart";

const monthlyData = [
  { label: "Ene", value: 38 },
  { label: "Feb", value: 42 },
  { label: "Mar", value: 35 },
  { label: "Abr", value: 55 },
  { label: "May", value: 64.5 },
];

const co2Data = [
  { label: "Ene", value: 5.6 },
  { label: "Feb", value: 6.2 },
  { label: "Mar", value: 5.1 },
  { label: "Abr", value: 8.1 },
  { label: "May", value: 8.4 },
];

const donutData = [
  { label: "Plástico", value: 24.5, color: "#2d7a4f" },
  { label: "Papel/Cartón", value: 18.3, color: "#3a9c63" },
  { label: "Vidrio", value: 12.7, color: "#5cb87a" },
  { label: "Metal", value: 9.0, color: "#f0b429" },
];

const achievements = [
  { icon: "🌳", title: "1.2 árboles equivalentes en CO₂", desc: "CO₂ compensado por tu reciclaje", color: "#2d7a4f" },
  { icon: "💧", title: "120 litros de agua ahorrados", desc: "Agua que no necesitó tratarse", color: "#2563eb" },
  { icon: "⚡", title: "45 kWh de energía", desc: "Energía ahorrada en producción", color: "#f0b429" },
  { icon: "🏭", title: "12 kg menos de emisiones", desc: "CO₂ equivalente evitado", color: "#dc2626" },
];

export default function Impacto() {
  return (
    <>
      <PageHeader title="Impacto Ambiental" subtitle="Tu contribución al planeta" icon="🌿" />
      <div className="page-content">

        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)", marginBottom: 20 }}>
          <div className="stat-card green">
            <div className="stat-label">Total reciclado</div>
            <div className="stat-value">64.5 kg</div>
            <div className="stat-change">este mes</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">CO₂ evitado</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>8.4 kg</div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>= 1.2 árboles</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Agua ahorrada</div>
            <div className="stat-value" style={{ color: "#2563eb" }}>120 L</div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>este mes</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-label">Nivel de impacto</div>
            <div className="stat-value">Alto</div>
            <div className="stat-change">top 15% usuarios</div>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="card-title">📈 Residuos reciclados por mes (kg)</div>
            <LineChart data={monthlyData} color="#2d7a4f" />
          </div>
          <div className="card">
            <div className="card-title">📈 CO₂ evitado por mes (kg)</div>
            <LineChart data={co2Data} color="#3a9c63" />
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="card-title">🥧 Composición de residuos</div>
            <DonutChart segments={donutData} size={160} />
          </div>

          <div className="card">
            <div className="card-title">🏅 Logros ambientales</div>
            {achievements.map((a, i) => (
              <div className="item-row" key={i}>
                <div style={{ width: 44, height: 44, borderRadius: "var(--radius-md)", background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{a.icon}</div>
                <div className="item-info">
                  <div className="item-name" style={{ color: a.color }}>{a.title}</div>
                  <div className="item-meta">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">🌍 Tu impacto acumulado</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
            {[
              { label: "Total reciclado", value: "234.5 kg", icon: "♻️", sublabel: "desde que te uniste" },
              { label: "CO₂ total evitado", value: "34.6 kg", icon: "🌱", sublabel: "= 4.9 árboles" },
              { label: "Agua total ahorrada", value: "520 L", icon: "💧", sublabel: "acumulado" },
              { label: "Entregas realizadas", value: "28", icon: "📦", sublabel: "viajes al punto" },
            ].map((m, i) => (
              <div key={i} style={{ textAlign: "center", padding: "20px 16px", background: "var(--green-ultra-pale)", borderRadius: "var(--radius-lg)", border: "1px solid var(--green-pale)" }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{m.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, color: "var(--green-dark)" }}>{m.value}</div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--gray-700)", marginTop: 4 }}>{m.label}</div>
                <div style={{ fontSize: 12, color: "var(--gray-400)" }}>{m.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}