// src/components/gacha/GachaEffectOverlay.jsx
export default function GachaEffectOverlay({ phase, rarity }) {
  // phase: "idle" | "loading" | "reveal"
  if (phase === "idle") return null;

  const isReveal = phase === "reveal";

  // レア度で雰囲気を変える（必要なら後で調整）
  const borderColor =
    rarity === "SSR" || rarity === "UR"
      ? "#a855f7"
      : rarity === "SR"
      ? "#f59e0b"
      : rarity === "R"
      ? "#3b82f6"
      : "#dddddd";

  const boxShadow =
    rarity === "SSR" || rarity === "UR"
      ? "0 0 40px rgba(168,85,247,0.8)"
      : rarity === "SR"
      ? "0 0 35px rgba(245,158,11,0.7)"
      : rarity === "R"
      ? "0 0 28px rgba(59,130,246,0.55)"
      : "0 0 18px rgba(255,255,255,0.18)";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "grid",
        placeItems: "center",
        background: "rgba(0,0,0,0.7)",
      }}
    >
      <div
        style={{
          width: 320,
          borderRadius: 16,
          padding: 18,
          color: "#fff",
          background: "rgba(24,24,27,0.95)",
          border: `2px solid ${borderColor}`,
          boxShadow,
          transform: isReveal ? "scale(1)" : "scale(0.98)",
          transition: "transform 200ms ease-out",
        }}
      >
        {phase === "loading" && (
          <div style={{ display: "grid", gap: 12, justifyItems: "center" }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 999,
                border: "5px solid rgba(255,255,255,0.2)",
                borderTopColor: "#fff",
                animation: "spin 1s linear infinite",
              }}
            />
            <p style={{ margin: 0, opacity: 0.85 }}>演出中...</p>
          </div>
        )}

        {phase === "reveal" && (
          <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
            <p style={{ margin: 0, fontSize: 12, opacity: 0.75 }}>RESULT</p>
            <p style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
              {rarity ?? "?"}
            </p>
            <p style={{ margin: 0, opacity: 0.85 }}>当たり！</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}