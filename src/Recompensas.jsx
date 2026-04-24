import { useState } from "react";
import PageHeader from "./PageHeader";

const transactions = [
  { id: 1, icon: "🧴", title: "Entrega Botella de plástico", type: "entrada", pts: 120, date: "20 May 2024" },
  { id: 2, icon: "📦", title: "Entrega Cartón", type: "entrada", pts: 80, date: "18 May 2024" },
  { id: 3, icon: "%", title: "Canje 10% descuento", type: "salida", pts: 1000, date: "15 May 2024" },
  { id: 4, icon: "🍾", title: "Entrega Vidrio", type: "entrada", pts: 60, date: "15 May 2024" },
  { id: 5, icon: "🥫", title: "Entrega Latas aluminio", type: "entrada", pts: 40, date: "12 May 2024" },
  { id: 6, icon: "⭐", title: "Bono bienvenida", type: "entrada", pts: 200, date: "01 May 2024" },
  { id: 7, icon: "☕", title: "Canje café gratis", type: "salida", pts: 600, date: "2 May 2024" },
];

const levels = [
  { name: "Reciclador Inicial", min: 0, max: 500, icon: "🌱" },
  { name: "Reciclador Activo", min: 500, max: 1500, icon: "🌿" },
  { name: "Reciclador Comprometido", min: 1500, max: 3000, icon: "🍃" },
  { name: "Reciclador Experto", min: 3000, max: 6000, icon: "🌳" },
  { name: "Reciclador Élite", min: 6000, max: 99999, icon: "🏆" },
];

export default function Puntos() {
  const [filter, setFilter] = useState("Todas");
  const totalPts = 2560;
  const currentLevel = levels.find(l => totalPts >= l.min && totalPts < l.max);
  const nextLevel = levels[levels.indexOf(currentLevel) + 1];
  const progress = nextLevel ? ((totalPts - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 : 100;

  const filtered = filter === "Todas" ? transactions : transactions.filter(t => (filter === "Ganancias" ? t.type === "entrada" : t.type === "salida"));

  return (
    <>
      <PageHeader title="Mis Puntos" subtitle="Administra tu saldo de puntos" icon="⭐" />
      <div className="page-content">

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <div className="stat-card green" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="stat-label">Saldo de puntos</div>
                <div className="stat-value" style={{ fontSize: 48, marginBottom: 4 }}>{totalPts.toLocaleString()}</div>
                <div className="stat-change">pts disponibles</div>
              </div>
              <span style={{ fontSize: 40 }}>⭐</span>
            </div>
            <div style={{ marginTop: 20 }}>
              <button className="btn" style={{ background: "rgba(255,255,255,0.2)", color: "white", border: "1.5px solid rgba(255,255,255,0.4)", width: "100%" }}>🎁 Canjear ahora</button>
            </div>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <div className="card-title">🏆 Nivel actual</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 36 }}>{currentLevel?.icon}</span>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>{currentLevel?.name}</div>
                {nextLevel && <div style={{ fontSize: 13, color: "var(--gray-500)" }}>Faltan {(nextLevel.min - totalPts).toLocaleString()} pts para {nextLevel.name}</div>}
              </div>
            </div>
            {nextLevel && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--gray-500)", marginBottom: 6 }}>
                  <span>{totalPts.toLocaleString()} pts</span>
                  <span>{nextLevel.min.toLocaleString()} pts</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
              </>
            )}
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              {levels.map((l, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 999, background: l.name === currentLevel?.name ? "var(--green-pale)" : "var(--gray-100)", fontSize: 12, fontWeight: l.name === currentLevel?.name ? 700 : 500, color: l.name === currentLevel?.name ? "var(--green-dark)" : "var(--gray-500)" }}>
                  <span>{l.icon}</span> {l.name.split(" ")[1]}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Puntos ganados</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>+{transactions.filter(t => t.type === "entrada").reduce((s, t) => s + t.pts, 0).toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Puntos canjeados</div>
            <div className="stat-value" style={{ color: "var(--red-main)" }}>-{transactions.filter(t => t.type === "salida").reduce((s, t) => s + t.pts, 0).toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Movimientos</div>
            <div className="stat-value" style={{ color: "var(--gray-800)" }}>{transactions.length}</div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div className="card-title" style={{ margin: 0 }}>📊 Historial de movimientos</div>
            <div className="tab-row" style={{ margin: 0 }}>
              {["Todas", "Ganancias", "Canjes"].map(f => (
                <button key={f} className={`tab-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          {filtered.map(t => (
            <div className="item-row" key={t.id}>
              <div className={`item-icon ${t.type === "entrada" ? "green" : "yellow"}`} style={{ fontWeight: 800 }}>{t.icon}</div>
              <div className="item-info">
                <div className="item-name">{t.title}</div>
                <div className="item-meta">{t.date}</div>
              </div>
              <span style={{ fontWeight: 800, fontSize: 16, color: t.type === "entrada" ? "var(--green-main)" : "var(--red-main)" }}>
                {t.type === "entrada" ? "+" : "-"}{t.pts} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}