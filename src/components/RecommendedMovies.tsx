import type { Movie } from "../types";

export default function RecommendedMovies(props: { movies: Movie[] }) {
  return (
    <div className="flex m-7 gap-4 justify-between">
      {props.movies.map((movie) => (
        <ul className="flex-1 relative border rounded-2xl" key={movie.id}>
          <img
            src={movie.poster}
            className="w-full h-50 object-cover border rounded-2xl"
          ></img>
          <ul className="absolute bottom-0 border rounded-b-2xl bg-black/60 w-full">
            <li>
              <b>{movie.title}</b>
            </li>
            <span className="text-sm text-stone-300">
              {movie.genre} ∙ {movie.runtime}
            </span>
          </ul>
        </ul>
      ))}
    </div>
  );
}
