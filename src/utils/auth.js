// 例：src/utils/auth.js（ファイル分けてもOK）
export const logout = (navigate) => {
  localStorage.removeItem("userId");
  localStorage.removeItem("userName");
  navigate("/login");
};