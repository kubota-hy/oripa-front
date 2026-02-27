import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

const Home = () => {
  const navigate = useNavigate();
  const [gachas, setGachas] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId || userId === "undefined") {
      navigate("/login");
      return;
    }

    const fetchGachas = async () => {
      try {
        setError("");
        const res = await axios.get("http://localhost:8080/gachas");
        setGachas(res.data);
      } catch {
        setError("ガチャ一覧の取得に失敗しました");
      }
    };
    fetchGachas();
  }, [navigate]);

  const getPriceCoin = (g) => g.priceCoin ?? g.price_coin ?? 0;
  const getRemaining = (g) => g.remainingStock ?? g.remaining_stock ?? 0;
  const getStatus = (g) => g.status ?? g.gachaStatus ?? g.gacha_status ?? "OPEN";

  if (error) return <p className="text-rose-300">{error}</p>;

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">ガチャ一覧</h1>
          <p className="text-sm text-zinc-400">在庫制（オリパ方式）</p>
        </div>
        <div className="text-sm text-zinc-400">
          全 {gachas.length} 件
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gachas.map((g) => {
          const price = getPriceCoin(g);
          const remaining = getRemaining(g);
          const status = getStatus(g);

          const canDraw = remaining > 0; // status判定は後で整えるなら追加

          return (
            <div
              key={g.id}
              className="rounded-2xl border border-zinc-900 bg-zinc-950 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold">{g.name}</div>
                  <div className="mt-1 text-sm text-zinc-400 line-clamp-2">
                    {g.description ?? "説明なし"}
                  </div>
                </div>

                <Badge className="bg-zinc-900 text-zinc-200 border border-zinc-800">
                  {status}
                </Badge>
              </div>

<button onClick={() => navigate("/admin/login")}>管理者</button>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-900">
                  <div className="text-xs text-zinc-400">価格</div>
                  <div className="mt-1 text-base font-semibold">{price} coin</div>
                </div>
                <div className="rounded-xl bg-zinc-900/40 p-3 border border-zinc-900">
                  <div className="text-xs text-zinc-400">残り</div>
                  <div className="mt-1 text-base font-semibold">{remaining}</div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button variant="ghost" className="w-full" onClick={() => navigate(`/gachas/${g.id}`)}>
                  詳細
                </Button>
                <Button className="w-full" disabled={!canDraw} onClick={() => navigate(`/gachas/${g.id}/draw`)}>
                  引く
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;