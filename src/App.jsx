import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Layout from "./components/Layout";

import Login from "./components/Login";
import Home from "./components/Home";
import MyPage from "./page/MyPage";
import History from "./page/History";
import Pending from "./page/Pending";
import Draw from "./page/Draw";
import AdminStock from "./page/AdminStock";
import AdminLogin from "./page/AdminLogin.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/history" element={<History />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/gachas/:gachaId/draw" element={<Draw />} />
          <Route path="/admin/stock" element={<AdminStock />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;