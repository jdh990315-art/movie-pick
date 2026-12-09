import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import { movie } from "./data/movies.ts";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  const scoreSum = movie[0].review
    ? movie[0].review.reduce((sum, score) => sum + score.user_score, 0)
    : 0;
  const avr = movie[0].review
    ? scoreSum / movie[0].review.length
    : "리뷰가 존재하지 않습니다.";
  return (
    <div className="min-h-screen pb-10 bg-gray-800 text-stone-50">
      <Header />
      <main>
        <MovieInfo avr={avr} />
        <Synopsis synopsis={movie[0].synopsis} />
        <CastList cast={movie[0].cast} />
        <ReviewList review={movie[0].review} avr={avr} />
        <RecommendedMovies movies={movie.filter((m) => m.id !== 1)} />
      </main>
      <footer className="border-t border-t-amber-50 pt-3 text-center">
        <p>
          <small>&copy; 2026 정동희. 작성일 : 2026-12-09</small>
        </p>
      </footer>
    </div>
  );
}

export default App;
