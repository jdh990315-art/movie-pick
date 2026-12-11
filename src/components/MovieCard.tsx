import type { Movie } from "../types";
export default function MovieCard(props: {
  movie: Movie;
  onSelect: (id: number) => void;
}) {
  const scoreSum = props.movie.review
    ? props.movie.review.reduce((sum, score) => sum + score.user_score, 0)
    : 0;
  const avr =
    props.movie.review && props.movie.review.length > 0
      ? `관객평점 ⭐${(scoreSum / props.movie.review.length).toFixed(1)}`
      : "리뷰가 존재하지 않습니다.";
  return (
    <div
      onClick={() => props.onSelect(props.movie.id)}
      className="relative bg-linear-to-br from-slate-500 to-slate-700 h-50 rounded-lg m-7"
    >
      <img
        src={props.movie.poster}
        className="w-full object-cover h-50 border rounded-2xl"
      />
      <div className="absolute bottom-0 w-full bg-black/60 p-2">
        <p>
          {props.movie.title}
          {"  "}
          <span className="text-sm">{props.movie.runtime}</span>
        </p>
        {props.movie.genre.map((g) => (
          <span key={g} className="mr-2">
            {g}
          </span>
        ))}
        <h2>{avr}</h2>
      </div>
    </div>
  );
}
