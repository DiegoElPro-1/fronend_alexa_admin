import { useState } from "react";
import PageHeader from "./PageHeader";

const initialEntregas = [
  { id: 1, icon: "🧴", name: "Botella de plástico (PET)", place: "Punto Verde Centro", date: "2024-05-20", kg: 2.25, pts: 120, status: "Validada", categoria: "Plástico" },
  { id: 2, icon: "📦", name: "Cartón", place: "EcoPunto Norte", date: "2024-05-18", kg: 3.80, pts: 80, status: "Validada", categoria: "Papel" },
  { id: 3, icon: "🍾", name: "Vidrio", place: "Punto Verde Centro", date: "2024-05-15", kg: 1.60, pts: 60, status: "Validada", categoria: "Vidrio" },
  { id: 4, icon: "🥫", name: "Latas de aluminio", place: "EcoPunto Sur", date: "2024-05-12", kg: 1.20, pts: 40, status: "Pendiente", categoria: "Metal" },
  { id: 5, icon: "📄", name: "Papel periódico", place: "EcoPunto Norte", date: "2024-05-08", kg: 2.00, pts: 50, status: "Validada", categoria: "Papel" },
];

const icons = { "Plástico": "🧴", "Papel": "📄", "Vidrio": "🍾", "Metal": "🥫", "Orgánico": "🌿", "Otro": "♻️" };
const puntosMap = { "Plástico": 53, "Papel": 25, "Vidrio": 37, "Metal": 33, "Orgánico": 15, "Otro": 20 };

export default function Entregas() {
  const [entregas, setEntregas] = useState(initialEntregas);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("Todas");
  const [form, setForm] = useState({ name: "", place: "", kg: "", categoria: "Plástico", date: "" });

  const filtered = filterStatus === "Todas" ? entregas : entregas.filter(e => e.status === filterStatus);

  const handleAdd = () => {
    if (!form.name || !form.place || !form.kg || !form.date) return;
    const kg = parseFloat(form.kg);
    const pts = Math.round(kg * puntosMap[form.categoria]);
    const newE = {
      id: Date.now(),
      icon: icons[form.categoria],
      name: form.name,
      place: form.place,
      date: form.date,
      kg,
      pts,
      status: "Pendiente",
      categoria: form.categoria,
    };
    setEntregas([newE, ...entregas]);
    setForm({ name: "", place: "", kg: "", categoria: "Plástico", date: "" });
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Eliminar esta entrega?")) setEntregas(entregas.filter(e => e.id !== id));
  };

  const handleValidate = (id) => {
    setEntregas(entregas.map(e => e.id === id ? { ...e, status: e.status === "Validada" ? "Pendiente" : "Validada" } : e));
  };

  const totalKg = entregas.reduce((s, e) => s + e.kg, 0).toFixed(1);
  const totalPts = entregas.reduce((s, e) => s + e.pts, 0);

  return (
    <>
      <PageHeader title="Mis Entregas" subtitle="Historial completo de reciclaje" icon="📦">
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Nueva entrega</button>
      </PageHeader>

      <div className="page-content">
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginBottom: 20 }}>
          <div className="stat-card green">
            <div className="stat-label">Total reciclado</div>
            <div className="stat-value">{totalKg} kg</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-label">Puntos generados</div>
            <div className="stat-value">{totalPts.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Entregas totales</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>{entregas.length}</div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div className="card-title" style={{ margin: 0 }}>📋 Historial de entregas</div>
            <div className="tab-row" style={{ margin: 0 }}>
              {["Todas", "Validada", "Pendiente"].map(s => (
                <button key={s} className={`tab-btn ${filterStatus === s ? "active" : ""}`} onClick={() => setFilterStatus(s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="table-wrapper">
            <table className="eco-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Punto de entrega</th>
                  <th>Fecha</th>
                  <th>Cantidad</th>
                  <th>Puntos</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><div className="empty-state-icon">📭</div><div className="empty-state-text">Sin entregas</div></div></td></tr>
                ) : filtered.map(e => (
                  <tr key={e.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 20 }}>{e.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600 }}>{e.name}</div>
                          <div style={{ fontSize: 11, color: "var(--gray-400)" }}>{e.categoria}</div>
                        </div>
                      </div>
                    </td>
                    <td>{e.place}</td>
                    <td>{new Date(e.date).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" })}</td>
                    <td><strong>{e.kg} kg</strong></td>
                    <td><span style={{ color: "var(--green-main)", fontWeight: 700 }}>+{e.pts}</span></td>
                    <td>
                      <span className={`badge ${e.status === "Validada" ? "badge-success" : "badge-warning"}`}>
                        {e.status === "Validada" ? "✓" : "⏳"} {e.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-sm btn-icon" title={e.status === "Validada" ? "Marcar pendiente" : "Validar"} onClick={() => handleValidate(e.id)}>
                          {e.status === "Validada" ? "↩" : "✓"}
                        </button>
                        <button className="btn btn-danger btn-sm btn-icon" title="Eliminar" onClick={() => handleDelete(e.id)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Nueva entrega</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Material</label>
              <input className="form-input" placeholder="Ej: Botellas PET" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Categoría</label>
              <select className="form-select" value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })}>
                {Object.keys(icons).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Punto de entrega</label>
              <input className="form-input" placeholder="Ej: Punto Verde Centro" value={form.place} onChange={e => setForm({ ...form, place: e.target.value })} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Cantidad (kg)</label>
                <input className="form-input" type="number" step="0.1" min="0" placeholder="0.0" value={form.kg} onChange={e => setForm({ ...form, kg: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Fecha</label>
                <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
            </div>
            {form.kg && <p style={{ fontSize: 13, color: "var(--green-main)", fontWeight: 600, marginBottom: 16 }}>Puntos estimados: +{Math.round(parseFloat(form.kg) * puntosMap[form.categoria] || 0)} pts</p>}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAdd}>Registrar entrega</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}