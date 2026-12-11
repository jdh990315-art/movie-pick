export default function SearchBar(props: {
  keyword: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      placeholder="영화 제목 검색"
      className="m-7 px-5 py-2 border rounded-lg bg-slate-950 border-slate-400 placeholder:text-gray-400"
      value={props.keyword}
      onChange={(e) => props.onChange(e.target.value)}
    />
  );
}
