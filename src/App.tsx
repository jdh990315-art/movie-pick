import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import type { LoadStatus, Movie, Genre } from "./types.ts";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
// import RecommendedMovies from "./components/RecommendedMovies";
import { useState, useEffect } from "react";
import MovieList from "./components/MovieList.tsx";
import SearchBar from "./components/SearchBar.tsx";
import GenreFilter from "./components/GenreFilter.tsx";
import { getAverage } from "./utils/movie";

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");
  const [movies, setMovies] = useState<Movie[]>([]);
  const filteredMovies = movies.filter(
    (f) =>
      f.title.includes(keyword) &&
      (genre === "전체" || f.genre.includes(genre)),
  );

  const selectedMovie = movies.find((m) => m.id === selectedId);
  const [status, setStatus] = useState<LoadStatus>("loading");
  async function loadMovies() {
    setStatus("loading");
    try {
      const res = await fetch("/api/movies.json");
      if (!res.ok) {
        throw new Error("응답 오류");
      }
      const resJson = await res.json();
      setMovies(resJson);
      setStatus("success");
    } catch (e) {
      setStatus("error");
    }
  }
  useEffect(() => {
    loadMovies();
  }, []);

  if (status === "loading") {
    return <p>불러오는 중...</p>;
  }
  if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <button type="button" onClick={loadMovies}>
          다시시도
        </button>
      </div>
    );
  }
  if (selectedMovie) {
    return (
      <div>
        <button type="button" onClick={() => setSelectedId(null)}>
          목록
        </button>
        <MovieInfo
          movie={selectedMovie}
          avr={getAverage(selectedMovie.review)}
        />
        <Synopsis synopsis={selectedMovie.synopsis} />
        <CastList cast={selectedMovie.cast} />
        <ReviewList
          review={selectedMovie.review}
          avr={getAverage(selectedMovie.review)}
        />
      </div>
    );
  }
  return (
    <div className="min-h-screen pb-10 bg-gray-800 text-stone-50">
      <Header />
      <div className="flex items-center">
        <SearchBar keyword={keyword} onChange={setKeyword} />
        <GenreFilter genre={genre} onSelect={setGenre} />
      </div>
      {filteredMovies.length === 0 ? (
        <p>검색 결과가 없습니다.</p>
      ) : (
        <MovieList movies={filteredMovies} onSelect={setSelectedId} />
      )}
      <main></main>
      <footer className="border-t border-t-amber-50 pt-3 text-center">
        <p>
          <small>&copy; 2026 정동희. 작성일 : 2026-12-09</small>
        </p>
      </footer>
    </div>
  );
}

export default App;
