import { useNavigate } from "react-router-dom";
import Button from "./ui/Button";

const Header = () => {
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");
  const isLogin = !!userId && userId !== "undefined";

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <div className="sticky top-0 z-50 border-b border-zinc-900 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="cursor-pointer text-lg font-bold tracking-tight"
            onClick={() => navigate("/")}
          >
            ORIPA
          </div>
          <span className="text-xs text-zinc-400">beta</span>
        </div>

        {isLogin ? (
          <div className="flex items-center gap-2">
            <div className="hidden sm:block text-sm text-zinc-300">
              こんにちは、<span className="font-semibold text-white">{userName ?? "ユーザー"}</span>
            </div>
            <Button variant="ghost" onClick={() => navigate("/")}>ガチャ</Button>
            <Button variant="ghost" onClick={() => navigate("/mypage")}>マイページ</Button>
            <Button variant="ghost" onClick={() => navigate("/pending")}>未開封</Button>
            <Button variant="ghost" onClick={() => navigate("/history")}>履歴</Button>
            <Button variant="danger" onClick={handleLogout}>ログアウト</Button>
            <button onClick={() => navigate("/admin/stock")}>管理：在庫</button>
          </div>
        ) : (
          <Button onClick={() => navigate("/login")}>ログイン</Button>
        )}
      </div>
    </div>
  );
};

export default Header;