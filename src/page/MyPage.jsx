import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const MyPage = () => {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId || userId === "undefined") {
      navigate("/login");
      return;
    }

    const fetchMyPage = async () => {
      try {
        setError("");
        const res = await axios.get("http://localhost:8080/mypage", {
          params: { userId },
        });
        setData(res.data);
      } catch (e) {
        setError("マイページ取得に失敗しました");
      }
    };

    fetchMyPage();
  }, [navigate]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!data) return <p style={{ maxWidth: 700, margin: "20px auto" }}>読み込み中...</p>;

  return (
    <div style={{ maxWidth: 700, margin: "20px auto" }}>
      <h2>マイページ</h2>

      <div style={{ border: "1px solid #ddd", padding: 14, borderRadius: 10 }}>
        <div style={{ fontSize: 18, fontWeight: "bold" }}>
          {data.userName || "ユーザー"}
        </div>

        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          <div>
            <b>コイン残高：</b>{data.coin}
          </div>
          <div>
            <b>未開封：</b>{data.pendingCount} 件
          </div>
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => navigate("/")}>ガチャ一覧へ</button>
          <button onClick={() => navigate("/pending")}>
            未開封を見る（{data.pendingCount}）
          </button>
          <button onClick={() => navigate("/history")}>履歴を見る</button>
        </div>
      </div>

      {/* 追加枠（あとで拡張しやすい） */}
      <div style={{ marginTop: 16, border: "1px solid #ddd", padding: 14, borderRadius: 10 }}>
        <h3 style={{ marginTop: 0 }}>メモ</h3>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>未開封は「コイン変換」か「発送依頼」ができます</li>
          <li>ガチャを引いた結果は履歴に保存されます</li>
        </ul>
      </div>
    </div>
  );
};

export default MyPage;