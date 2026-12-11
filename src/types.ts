// 타입 설계
// Union 타입
export type Genre = "액션" | "코미디" | "드라마" | "미스테리";
export type AgeRaiting = "ALL" | "12세" | "15세" | "19세";
export type ShowStatus = "상영중" | "개봉예정" | "상영종료";
export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";

// 객체 타입
// 영화 정보
export type Movie = {
  id: number; // 영화 고유 키
  title: string; // 영화제목
  poster: string; //포스터 이미지
  genre: Genre[]; // 영화 장르
  rating: AgeRaiting; // 관람제한나이
  date: string; // 개봉일
  status: ShowStatus; // 개봉상태
  runtime: string; // 영화 러닝타임
  score: number; //  평점
  director: string; // 감독
  cast?: CastMember[]; // 출연진 설명
  review?: Review[]; // 관람객 리뷰
  synopsis?: string; // 줄거리
  like: boolean;
};

export type CastMember = {
  name: string; // 출연진 이름
  gender: string; // 성별
  role: string; // 극중 역할
};

export type Review = {
  user_name: string; // 관람객 닉네임
  user_score: number; // 관람객 평점
  comment: string; // 관람객 평가
};

export type ReviewInput = {
  user_name: string;
  user_score: number;
  comment: string;
};
