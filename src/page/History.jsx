import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const History = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL"); // ALL / PENDING / AUTO_CONVERT など

  useEffect(() => {
    if (!userId || userId === "undefined") {
      navigate("/login");
      return;
    }

    const fetchHistory = async () => {
      try {
        setError("");
        const url = `http://localhost:8080/users/${userId}/gacha-results`;
        const res = await axios.get(url);
        setList(res.data);
      } catch (e) {
        setError("履歴の取得に失敗しました");
      }
    };

    fetchHistory();
  }, [navigate, userId]);

  const filtered = useMemo(() => {
    if (filter === "ALL") return list;
    return list.filter((r) => r.resultType === filter);
  }, [list, filter]);

  const formatDateTime = (iso) => (iso ? String(iso).replace("T", " ") : "");

  const typeLabel = (t) => {
    switch (t) {
      case "PENDING":
        return "未開封";
      case "AUTO_CONVERT":
        return "自動変換";
      case "COIN_CONVERTED":
        return "コイン変換";
      case "SHIPPING_REQUESTED":
        return "発送依頼中";
      default:
        return t ?? "";
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>当選履歴</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={() => setFilter("ALL")}>全件</button>
        <button onClick={() => setFilter("PENDING")}>未開封</button>
        <button onClick={() => setFilter("AUTO_CONVERT")}>自動変換</button>
        {/* 必要なら追加 */}
        {/* <button onClick={() => setFilter("COIN_CONVERTED")}>コイン変換</button> */}
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {filtered.length === 0 ? (
        <p>履歴がありません</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map((r) => (
            <div
              key={r.resultId}
              style={{ border: "1px solid #ddd", padding: 12, borderRadius: 10 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <b style={{ fontSize: 16 }}>
                    {r.cardName}（{r.rarity}）
                  </b>
                  <div style={{ marginTop: 6, color: "#555" }}>
                    ガチャ：{r.gachaName}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div>{typeLabel(r.resultType)}</div>
                  <div style={{ marginTop: 6, color: "#555" }}>
                    コイン価値：{r.cardCoinValue}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 8, color: "#777", fontSize: 12 }}>
                {formatDateTime(r.createdAt)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;