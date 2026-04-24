export default function PageHeader({ title, subtitle, icon, children }) {
  return (
    <div className="page-header">
      <div className="page-header-left">
        <span style={{ fontSize: 24 }}>{icon}</span>
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="header-user">
        {children}
        <div className="header-badge">
          <span style={{ fontSize: 22 }}>🔔</span>
          <span className="badge-count">3</span>
        </div>
        <div className="header-avatar">A</div>
      </div>
    </div>
  );
}