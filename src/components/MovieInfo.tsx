import type { Movie } from "../types";

export default function MovieInfo(props: {
  avr: number | string;
  movie: Movie;
}) {
  const mainmovie = props.movie;
  return (
    <>
      <div id="intro" className="flex m-7">
        <img src={mainmovie.poster} className="w-50" />
        <ul className="m-10 ">
          <li className="flex gap-2 mb-2">
            <span className="rounded-3xl bg-blue-500 px-2 py-0.5">
              {mainmovie.rating}
            </span>
            <span className="rounded-3xl bg-yellow-500 px-2 py-0.5">
              {mainmovie.status}
            </span>
          </li>
          <li className="text-4xl mb-2">{mainmovie.title}</li>
          <li className="flex gap-5 mb-2">
            {mainmovie.date} ∙ {mainmovie.genre[0]},{mainmovie.genre[1]} ∙{" "}
            {mainmovie.runtime}
          </li>
          <li className="text-stone-300 text-sm">감독 {mainmovie.director}</li>
          <li>
            ⭐{props.avr}
            <span className="text-stone-300 text-xs"> /5</span>
          </li>
        </ul>
      </div>
    </>
  );
}

// export type Movie = {
//   id: number; // 영화 고유 키
//   title: string; // 영화제목
//   poster: string; //포스터 이미지
//   genre: Genre[]; // 영화 장르
//   rating: AgeRaiting; // 관람제한나이
//   date: string; // 개봉일
//   status: ShowStatus; // 개봉상태
//   runtime: string; // 영화 러닝타임
//   score: number; //  평점
//   director: string; // 감독
//   cast?: CastMember[]; // 출연진 설명
//   review?: Review[]; // 관람객 리뷰
// };
