import Badge from "./ui/Badge";

const rarityStyle = (rarity) => {
  switch (rarity) {
    case "C":
      return "bg-zinc-800 text-zinc-200 border border-zinc-700";
    case "U":
      return "bg-emerald-950 text-emerald-200 border border-emerald-900";
    case "R":
      return "bg-sky-950 text-sky-200 border border-sky-900";
    case "SR":
      return "bg-purple-950 text-purple-200 border border-purple-900";
    case "SEC":
      return "bg-amber-950 text-amber-200 border border-amber-900";
    default:
      return "bg-zinc-800 text-zinc-200 border border-zinc-700";
  }
};

export default function RarityBadge({ rarity }) {
  return <Badge className={rarityStyle(rarity)}>{rarity}</Badge>;
}