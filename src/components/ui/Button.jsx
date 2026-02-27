const base =
  "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition " +
  "focus:outline-none focus:ring-2 focus:ring-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  primary: "bg-white text-zinc-900 hover:bg-zinc-200",
  ghost: "bg-zinc-900 text-zinc-100 hover:bg-zinc-800 border border-zinc-800",
  danger: "bg-rose-500 text-white hover:bg-rose-600",
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}