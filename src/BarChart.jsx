export default function BarChart({ data, color = "#3a9c63", highlightColor = "#f0b429" }) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
      {data.map((d, i) => {
        const pct = (d.value / max) * 100;
        const isHighlight = d.highlight;
        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            {isHighlight && (
              <div
                style={{
                  background: isHighlight ? highlightColor : "transparent",
                  color: "white",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: 6,
                  whiteSpace: "nowrap",
                }}
              >
                {d.value} kg
              </div>
            )}
            <div
              style={{
                width: "100%",
                height: `${pct}%`,
                minHeight: 8,
                background: isHighlight ? highlightColor : color,
                borderRadius: "6px 6px 0 0",
                opacity: isHighlight ? 1 : 0.45,
                transition: "all 0.4s ease",
              }}
            />
            <span
              style={{ fontSize: 10, color: "var(--gray-500)", fontWeight: 500 }}
            >
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}