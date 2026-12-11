import type { Movie } from "../types";
import MovieCard from "./MovieCard";

export default function MovieList(props: {
  movies: Movie[];
  onSelect: (id: number) => void;
}) {
  const list = props.movies.map((m) => (
    <MovieCard key={m.id} movie={m} onSelect={props.onSelect} />
  ));
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl m-3">
      {list}
    </div>
  );
}
