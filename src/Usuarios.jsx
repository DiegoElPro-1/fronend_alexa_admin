import { useState } from "react";
import PageHeader from "./PageHeader";

const initUsers = [
  { id: 1, name: "Ana García", email: "ana.garcia@email.com", role: "admin", active: true, joined: "2024-01-15", pts: 2560, entregas: 28 },
  { id: 2, name: "Carlos Martínez", email: "carlos.m@email.com", role: "usuario", active: true, joined: "2024-02-20", pts: 1340, entregas: 14 },
  { id: 3, name: "Laura Rodríguez", email: "laura.r@email.com", role: "usuario", active: false, joined: "2024-03-05", pts: 780, entregas: 8 },
  { id: 4, name: "Diego Pérez", email: "diego.perez@email.com", role: "usuario", active: true, joined: "2024-03-18", pts: 2100, entregas: 22 },
  { id: 5, name: "Sofía López", email: "sofia.l@email.com", role: "admin", active: true, joined: "2024-01-01", pts: 3200, entregas: 35 },
];

const avatarColors = ["#2d7a4f", "#f0b429", "#2563eb", "#dc2626", "#7c3aed", "#d97706"];

function getInitials(name) {
  return name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase();
}

export default function Usuarios() {
  const [users, setUsers] = useState(initUsers);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("Todos");
  const [form, setForm] = useState({ name: "", email: "", role: "usuario" });
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "Todos" || u.role === filterRole.toLowerCase();
    return matchSearch && matchRole;
  });

  const openAdd = () => { setForm({ name: "", email: "", role: "usuario" }); setEditUser(null); setShowModal(true); };
  const openEdit = (u) => { setForm({ name: u.name, email: u.email, role: u.role }); setEditUser(u); setShowModal(true); };

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    if (editUser) {
      setUsers(users.map(u => u.id === editUser.id ? { ...u, ...form } : u));
    } else {
      setUsers([...users, { id: Date.now(), ...form, active: true, joined: new Date().toISOString().split("T")[0], pts: 0, entregas: 0 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
    setConfirmDelete(null);
  };

  const handleToggle = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const activeCount = users.filter(u => u.active).length;
  const adminCount = users.filter(u => u.role === "admin").length;

  return (
    <>
      <PageHeader title="Usuarios" subtitle="Gestión de usuarios de la plataforma" icon="👤">
        <button className="btn btn-primary" onClick={openAdd}>+ Nuevo usuario</button>
      </PageHeader>

      <div className="page-content">
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)", marginBottom: 20 }}>
          <div className="stat-card green">
            <div className="stat-label">Total usuarios</div>
            <div className="stat-value">{users.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Activos</div>
            <div className="stat-value" style={{ color: "var(--green-main)" }}>{activeCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Inactivos</div>
            <div className="stat-value" style={{ color: "var(--red-main)" }}>{users.length - activeCount}</div>
          </div>
          <div className="stat-card yellow">
            <div className="stat-label">Administradores</div>
            <div className="stat-value">{adminCount}</div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
            <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
              <span className="search-icon">🔍</span>
              <input className="form-input search-input" placeholder="Buscar por nombre o correo..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="tab-row" style={{ margin: 0 }}>
              {["Todos", "Admin", "Usuario"].map(r => (
                <button key={r} className={`tab-btn ${filterRole === r ? "active" : ""}`} onClick={() => setFilterRole(r)}>{r}</button>
              ))}
            </div>
          </div>

          <div className="table-wrapper">
            <table className="eco-table">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Puntos</th>
                  <th>Entregas</th>
                  <th>Miembro desde</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8}><div className="empty-state"><div className="empty-state-icon">👥</div><div className="empty-state-text">Sin usuarios</div></div></td></tr>
                ) : filtered.map((u, idx) => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="avatar" style={{ background: `${avatarColors[idx % avatarColors.length]}20`, color: avatarColors[idx % avatarColors.length] }}>
                          {getInitials(u.name)}
                        </div>
                        <span style={{ fontWeight: 600 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--gray-500)" }}>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === "admin" ? "badge-blue" : "badge-gray"}`}>
                        {u.role === "admin" ? "🛡 Admin" : "👤 Usuario"}
                      </span>
                    </td>
                    <td><span style={{ fontWeight: 700, color: "var(--green-main)" }}>⭐ {u.pts.toLocaleString()}</span></td>
                    <td>{u.entregas}</td>
                    <td style={{ color: "var(--gray-500)" }}>{new Date(u.joined).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" })}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button className={`toggle ${u.active ? "on" : ""}`} onClick={() => handleToggle(u.id)} title={u.active ? "Desactivar usuario" : "Activar usuario"} />
                        <span style={{ fontSize: 12, color: u.active ? "var(--green-main)" : "var(--gray-400)", fontWeight: 600 }}>
                          {u.active ? "Activo" : "Inactivo"}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button className="btn btn-outline btn-sm btn-icon" title="Editar" onClick={() => openEdit(u)}>✏️</button>
                        <button className="btn btn-danger btn-sm btn-icon" title="Eliminar" onClick={() => setConfirmDelete(u)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editUser ? "Editar usuario" : "Nuevo usuario"}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Nombre completo</label>
              <input className="form-input" placeholder="Ej: Juan Pérez" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input className="form-input" type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Rol</label>
              <div style={{ display: "flex", gap: 10 }}>
                {["usuario", "admin"].map(r => (
                  <button key={r} onClick={() => setForm({ ...form, role: r })} className={`btn ${form.role === r ? "btn-primary" : "btn-outline"}`} style={{ flex: 1, textTransform: "capitalize" }}>
                    {r === "admin" ? "🛡 Administrador" : "👤 Usuario"}
                  </button>
                ))}
              </div>
            </div>
            {!form.name.trim() && <p style={{ color: "var(--red-main)", fontSize: 12, marginBottom: 12 }}>El nombre es requerido</p>}
            {!form.email.trim() && <p style={{ color: "var(--red-main)", fontSize: 12, marginBottom: 12 }}>El correo es requerido</p>}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleSave}>{editUser ? "Guardar cambios" : "Crear usuario"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", padding: "8px 0 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "var(--gray-800)", marginBottom: 8 }}>¿Eliminar usuario?</div>
              <p style={{ color: "var(--gray-500)", fontSize: 14 }}>Se eliminará permanentemente a <strong>{confirmDelete.name}</strong>. Esta acción no se puede deshacer.</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setConfirmDelete(null)}>Cancelar</button>
              <button className="btn" style={{ flex: 1, background: "var(--red-main)", color: "white" }} onClick={() => handleDelete(confirmDelete.id)}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}