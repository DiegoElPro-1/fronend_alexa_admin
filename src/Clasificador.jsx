import { useState, useRef } from "react";
import PageHeader from "./PageHeader";

const mockResults = [
  { material: "Plástico (PET)", confidence: 98, bin: "Caneca blanca", icon: "🧴", color: "#2d7a4f", tips: "Vacía y aplasta la botella antes de reciclar. Retira la tapa." },
  { material: "Cartón", confidence: 95, bin: "Caneca gris", icon: "📦", color: "#6b7280", tips: "Dobla el cartón para ocupar menos espacio. Retira cinta o grapas." },
  { material: "Vidrio", confidence: 91, bin: "Caneca verde", icon: "🍾", color: "#3a9c63", tips: "No mezcles vidrio roto. Enjuaga el envase antes de reciclar." },
  { material: "Aluminio", confidence: 89, bin: "Caneca amarilla", icon: "🥫", color: "#f0b429", tips: "Aplasta la lata para ahorrar espacio. Enjuaga si tenía alimentos." },
];

const history = [
  { icon: "🧴", material: "Plástico (PET)", confidence: 98, date: "Hace 2 horas" },
  { icon: "📦", material: "Cartón", confidence: 95, date: "18 May" },
  { icon: "🍾", material: "Vidrio", confidence: 91, date: "15 May" },
];

export default function Clasificador() {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResult(null);
    setLoading(true);
    setTimeout(() => {
      setResult(mockResults[Math.floor(Math.random() * mockResults.length)]);
      setLoading(false);
    }, 1800);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleReset = () => {
    setPreview(null);
    setResult(null);
  };

  return (
    <>
      <PageHeader title="Clasificador con IA" subtitle="Identifica el tipo de residuo automáticamente" icon="📷" />
      <div className="page-content">
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-title">📸 Subir imagen del residuo</div>
              {!preview ? (
                <div
                  onDragOver={e => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileRef.current.click()}
                  style={{
                    border: `2px dashed ${dragging ? "var(--green-main)" : "var(--gray-300)"}`,
                    borderRadius: "var(--radius-lg)",
                    padding: "48px 24px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: dragging ? "var(--green-ultra-pale)" : "var(--gray-50)",
                    transition: "var(--transition)",
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
                  <p style={{ fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>Arrastra una imagen aquí</p>
                  <p style={{ fontSize: 13, color: "var(--gray-400)" }}>o haz clic para seleccionar</p>
                  <p style={{ fontSize: 11, color: "var(--gray-300)", marginTop: 8 }}>PNG, JPG, WEBP</p>
                </div>
              ) : (
                <div style={{ position: "relative" }}>
                  <img src={preview} alt="preview" style={{ width: "100%", borderRadius: "var(--radius-lg)", maxHeight: 280, objectFit: "cover", display: "block" }} />
                  {loading && (
                    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", borderRadius: "var(--radius-lg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white" }}>
                      <div style={{ fontSize: 36, animation: "pulse 1s infinite" }}>🔍</div>
                      <p style={{ fontWeight: 600, marginTop: 10 }}>Analizando residuo...</p>
                    </div>
                  )}
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
              <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => fileRef.current.click()}>
                  📸 {preview ? "Cambiar imagen" : "Seleccionar imagen"}
                </button>
                {preview && <button className="btn btn-outline" onClick={handleReset}>🗑 Limpiar</button>}
              </div>
            </div>

            <div className="card">
              <div className="card-title">🕐 Historial de clasificaciones</div>
              {history.map((h, i) => (
                <div className="item-row" key={i}>
                  <div className="item-icon green">{h.icon}</div>
                  <div className="item-info">
                    <div className="item-name">{h.material}</div>
                    <div className="item-meta">{h.date}</div>
                  </div>
                  <span className="badge badge-success">Confianza {h.confidence}%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {result ? (
              <div className="card" style={{ border: `2px solid ${result.color}20` }}>
                <div style={{ background: `${result.color}15`, borderRadius: "var(--radius-md)", padding: "20px", marginBottom: 20, textAlign: "center" }}>
                  <div style={{ fontSize: 56, marginBottom: 8 }}>{result.icon}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800, color: result.color }}>{result.material}</div>
                  <div style={{ fontSize: 13, color: "var(--gray-500)", marginTop: 4 }}>Confianza de clasificación</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginTop: 8 }}>
                    <div className="progress-bar" style={{ flex: 1, height: 10 }}>
                      <div className="progress-fill" style={{ width: `${result.confidence}%`, background: result.color }} />
                    </div>
                    <strong style={{ color: result.color }}>{result.confidence}%</strong>
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Caneca recomendada</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--gray-50)", borderRadius: "var(--radius-md)", padding: "12px 16px" }}>
                    <span style={{ fontSize: 24 }}>🗑</span>
                    <span style={{ fontWeight: 700, fontSize: 16, color: "var(--gray-800)" }}>{result.bin}</span>
                  </div>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Consejos de reciclaje</div>
                  <p style={{ fontSize: 14, color: "var(--gray-600)", background: "var(--green-ultra-pale)", borderRadius: "var(--radius-md)", padding: "12px 16px", borderLeft: "3px solid var(--green-main)" }}>{result.tips}</p>
                </div>
                <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleReset}>📸 Clasificar otro residuo</button>
              </div>
            ) : (
              <div className="card" style={{ textAlign: "center", padding: "60px 24px" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🤖</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--gray-700)", marginBottom: 8 }}>IA lista para clasificar</h3>
                <p style={{ fontSize: 14, color: "var(--gray-400)" }}>Sube una imagen de tu residuo y la IA lo identificará automáticamente</p>
              </div>
            )}

            <div className="card" style={{ marginTop: 20 }}>
              <div className="card-title">♻️ Guía de colores</div>
              {[
                { color: "#ffffff", border: "#d1d5db", label: "Caneca blanca", material: "Plástico, envases" },
                { color: "#22c55e", label: "Caneca verde", material: "Vidrio" },
                { color: "#6b7280", label: "Caneca gris", material: "Papel y cartón" },
                { color: "#f0b429", label: "Caneca amarilla", material: "Metales" },
                { color: "#ef4444", label: "Caneca roja", material: "Residuos peligrosos" },
              ].map((b, i) => (
                <div className="item-row" key={i} style={{ paddingTop: 10, paddingBottom: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: b.color, border: b.border ? `2px solid ${b.border}` : "2px solid transparent", flexShrink: 0 }} />
                  <div className="item-info">
                    <div className="item-name">{b.label}</div>
                    <div className="item-meta">{b.material}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}