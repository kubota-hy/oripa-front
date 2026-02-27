import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Pending = () => {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  const fetchPending = async () => {
    if (!userId || userId === "undefined") {
      navigate("/login");
      return;
    }

    try {
      setError("");
      setLoading(true);

      // ✅ こっちを使う（type指定より堅い）
      const url = `http://localhost:8080/users/${userId}/gacha-results/pending`;
      const res = await axios.get(url);

      setList(res.data);
    } catch (e) {
      setError("未開封一覧の取得に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const requestShipping = async (resultId) => {
    try {
      setError("");
      const url = `http://localhost:8080/users/${userId}/gacha-results/${resultId}/shipping-request`;
      await axios.post(url);
      await fetchPending();
    } catch (e) {
      setError("発送依頼に失敗しました");
    }
  };

  const convertToCoin = async (resultId) => {
    try {
      setError("");
      const url = `http://localhost:8080/users/${userId}/gacha-results/${resultId}/convert-coin`;
      await axios.post(url);
      await fetchPending();
    } catch (e) {
      setError("コイン変換に失敗しました");
    }
  };

  const formatDateTime = (iso) => (iso ? String(iso).replace("T", " ") : "");

  if (loading) return <p style={{ maxWidth: 900, margin: "20px auto" }}>読み込み中...</p>;

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>未開封（PENDING）</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {list.length === 0 ? (
        <p>未開封はありません</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {list.map((r) => (
            <div key={r.resultId} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <b>
                    {r.cardName}（{r.rarity}）
                  </b>
                  <div style={{ marginTop: 6, color: "#555" }}>ガチャ：{r.gachaName}</div>
                  <div style={{ marginTop: 6, color: "#777", fontSize: 12 }}>
                    {formatDateTime(r.createdAt)}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button onClick={() => requestShipping(r.resultId)}>発送依頼</button>
                  <button onClick={() => convertToCoin(r.resultId)}>コイン変換</button>
                </div>
              </div>

              <div style={{ marginTop: 8, color: "#555" }}>コイン価値：{r.cardCoinValue}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pending;