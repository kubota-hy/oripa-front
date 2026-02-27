import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:8080";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      // ✅ 例：管理者ログインAPI（後述）
      const res = await axios.post(`${API_BASE}/admin/login`, {
        email,
        password,
      });

      // 例：{ adminId: 1, name: "admin" } を返す想定
      localStorage.setItem("adminId", String(res.data.adminId));
      navigate("/admin/stock");
    } catch (e2) {
      setError("管理者ログインに失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: "20px auto" }}>
      <h2>管理者ログイン</h2>

      <form onSubmit={handleLogin} style={{ display: "grid", gap: 10 }}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" type="password" />
        <button disabled={loading}>{loading ? "ログイン中..." : "ログイン"}</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}