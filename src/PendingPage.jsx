import { useState } from "react";
import { api } from "./api/client";

export default function PendingPage() {
  const [userId, setUserId] = useState(1);
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const res = await api.get(`/users/${userId}/gacha-results/pending`);
      setData(res.data);
    } catch (e) {
      setError(e?.response?.data?.message ?? e.message);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Pending</h2>

      <div style={{ marginBottom: 12 }}>
        <label>
          userId:{" "}
          <input
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            style={{ width: 80 }}
          />
        </label>
        <button onClick={load} style={{ marginLeft: 8 }}>
          Load
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <pre style={{ background: "#111", color: "#0f0", padding: 12 }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}