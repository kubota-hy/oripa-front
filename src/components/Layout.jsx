const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
    </div>
  );
};

export default Layout;