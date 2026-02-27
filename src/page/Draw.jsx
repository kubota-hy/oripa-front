import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import GachaEffectOverlay from "../components/gacha/GachaEffectOverlay";

const Draw = () => {
  const navigate = useNavigate();
  const { gachaId } = useParams();

  const [gacha, setGacha] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // ✅ 演出フェーズ追加
  // idle -> loading(演出中) -> reveal(結果見せ) -> idle
  const [phase, setPhase] = useState("idle");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId || userId === "undefined") {
      navigate("/login");
      return;
    }

    const fetchGacha = async () => {
      try {
        setError("");
        const res = await axios.get(`http://localhost:8080/gachas/${gachaId}`);
        setGacha(res.data);
      } catch (e) {
        setGacha(null);
      }
    };

    fetchGacha();
  }, [navigate, userId, gachaId]);

  const handleDraw = async () => {
    if (phase !== "idle") return;

    try {
      setError("");
      setResult(null);

      // ✅ まず演出開始
      setPhase("loading");

      const url = `http://localhost:8080/gachas/${gachaId}/draw`;
      const res = await axios.post(url, null, { params: { userId } });
      const data = res.data;

      // ✅ “溜め” → 結果を表示（演出の気持ちよさ）
      setTimeout(() => {
        setResult(data);
        setPhase("reveal");
      }, 1200);

      // ✅ reveal を少し見せたら閉じる（好みで調整）
      setTimeout(() => {
        setPhase("idle");
      }, 2000);
    } catch (e) {
      setPhase("idle");
      setError(
        e?.response?.data?.message
          ? String(e.response.data.message)
          : "ガチャに失敗しました"
      );
    }
  };

 const cardName = result?.cardName ?? result?.card?.name;

// ① レスポンスにrarityがあればそれ優先
const rarityRaw = result?.rarity ?? result?.card?.rarity;

// ② 無ければカード名から推測（例: "Uカード", "SR○○", "SSR_○○", "UR ○○"）
const rarityFromName = (() => {
  if (!cardName) return null;

  const name = String(cardName).trim();

  // 長い順（SSRがSRに食われないように）
  const patterns = ["SSR", "SR", "UR", "R", "U", "C"];

  // "Uカード" / "SSRなんとか" のような先頭一致
  for (const p of patterns) {
    if (name.startsWith(p)) return p;
  }

  // "U カード" のようにスペース区切りの先頭がレア度
  const head = name.split(/\s+/)[0];
  if (patterns.includes(head)) return head;

  return null;
})();

const rarity = rarityRaw ?? rarityFromName;

const resultType = result?.resultType ?? result?.status ?? result?.type;

  return (
    <div style={{ maxWidth: 700, margin: "20px auto" }}>
      {/* ✅ ここが演出オーバーレイ */}
      <GachaEffectOverlay phase={phase} rarity={rarity} />

      <h2>ガチャを引く</h2>

      <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 10 }}>
        <div>
          <b>Gacha ID:</b> {gachaId}
        </div>
        {gacha && (
          <>
            <div style={{ marginTop: 6 }}>
              <b>名前:</b> {gacha.name}
            </div>
            <div style={{ marginTop: 6 }}>
              <b>価格:</b> {gacha.priceCoin ?? gacha.price_coin ?? "-"} コイン
            </div>
            <div style={{ marginTop: 6 }}>
              <b>残り:</b>{" "}
              {gacha.remainingStock ?? gacha.remaining_stock ?? "-"}
            </div>
          </>
        )}
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button onClick={() => navigate("/")} disabled={phase !== "idle"}>
          一覧へ戻る
        </button>

        <button onClick={handleDraw} disabled={phase !== "idle"}>
          {phase === "idle" ? "引く" : "抽選中..."}
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}

      {result && (
        <div
          style={{
            marginTop: 16,
            border: "1px solid #ddd",
            padding: 12,
            borderRadius: 10,
          }}
        >
          <h3>結果</h3>
          <div>
            <b>カード:</b> {cardName ?? "(カード名不明)"}
          </div>
          <div>
            <b>レア:</b> {rarity ?? "(不明)"}
          </div>
          <div>
            <b>状態:</b> {resultType ?? "(不明)"}
          </div>

          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button onClick={() => navigate("/pending")}>未開封を見る</button>
            <button onClick={() => navigate("/history")}>履歴を見る</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Draw;