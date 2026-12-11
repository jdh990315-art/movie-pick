import type { Genre } from "../types";

export default function GenreFilter(props: {
  genre: Genre | "전체";
  onSelect: (v: Genre | "전체") => void;
}) {
  const list: (Genre | "전체")[] = [
    "전체",
    "액션",
    "코미디",
    "드라마",
    "미스테리",
  ];
  return (
    <div className="flex gap-4">
      {list.map((g) => (
        <button
          className={`rounded-2xl px-3 py-1 ${props.genre === g ? "bg-slate-950" : "bg-slate-400"}`}
          key={g}
          onClick={() => props.onSelect(g)}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
