import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:8080";

export default function AdminStock() {
  const navigate = useNavigate();                 // ✅ ここ（関数の中）
  const adminId = localStorage.getItem("adminId"); // ✅ ここ（関数の中）

  const [gachaId, setGachaId] = useState("");
  const [items, setItems] = useState([]);

  const [cardId, setCardId] = useState("");
  const [addQty, setAddQty] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!adminId || adminId === "undefined") {
      navigate("/admin/login");
    }
  }, [adminId, navigate]);

  const loadItems = async (gId) => {
    const idNum = Number(gId);
    if (!idNum || idNum <= 0) return;

    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${API_BASE}/admin/gachas/${idNum}/items`, {
        headers: { "X-ADMIN-ID": adminId }, // ✅ 付けるならここ
      });
      setItems(res.data ?? []);
    } catch (e) {
      setError("在庫一覧の取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  const handleAddStock = async () => {
    const gId = Number(gachaId);
    const cId = Number(cardId);
    const qty = Number(addQty);
    if (!gId || !cId || !qty) return;

    try {
      setLoading(true);
      setError("");
      setMsg("");

      await axios.post(
        `${API_BASE}/admin/gachas/${gId}/items/stock`,
        { cardId: cId, addQty: qty },
        { headers: { "X-ADMIN-ID": adminId } } // ✅ 付けるならここ
      );

      setMsg("在庫追加OK");
      await loadItems(gId);
    } catch (e) {
      setError("在庫追加に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "20px auto" }}>
      <h2>管理者：在庫</h2>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => navigate("/")}>戻る</button>
        <button onClick={() => navigate("/admin/login")}>管理ログインへ</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <input
          value={gachaId}
          onChange={(e) => setGachaId(e.target.value)}
          placeholder="gachaId"
        />
        <button disabled={loading} onClick={() => loadItems(gachaId)}>
          在庫表示
        </button>
      </div>

      <div style={{ marginTop: 12 }}>
        <input value={cardId} onChange={(e) => setCardId(e.target.value)} placeholder="cardId" />
        <input value={addQty} onChange={(e) => setAddQty(e.target.value)} placeholder="addQty" />
        <button disabled={loading} onClick={handleAddStock}>
          追加
        </button>
      </div>

      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <pre style={{ marginTop: 12 }}>{JSON.stringify(items, null, 2)}</pre>
    </div>
  );
}