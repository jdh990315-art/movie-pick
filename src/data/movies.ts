import type { Movie } from "../types";

export const movie: Movie[] = [
  {
    id: 1,
    title: "폭설",
    poster: "/images/폭설.jpg",
    genre: ["미스테리", "드라마"],
    rating: "15세",
    date: "2026",
    status: "상영중",
    runtime: "89분",
    score: 4.5,
    director: "홍의정",
    cast: [
      { name: "김윤석", gender: "남", role: "갑수 역" },
      { name: "구교환", gender: "남", role: "현택 역" },
      { name: "노윤서", gender: "여", role: "주연" },
    ],
    review: [
      { user_name: "영화리뷰1", user_score: 4.5, comment: "재밌었다." },
      { user_name: "영화리뷰2", user_score: 4.5, comment: "좋았다." },
      { user_name: "영화리뷰3", user_score: 4.5, comment: "흥미로웠다." },
    ],
    synopsis: `“눈 설(雪) 까마귀 오(烏). 여기가 어떤 곳인지도 모르고 왔어?”
     퇴직을 하루 앞둔 역장 갑수는 마지막 열차를 통과시키고
      평생을 지켜오던 설오역을 떠날 준비를 한다. 
      하지만 하필 폭설이 쏟아지며 후임의 도착이 늦어지고, 설오역은 눈 속에 고립되고 만다. 
      “저 선배님이랑 임무 교대하러 온 이현택입니다.
      ” 다음 날, 후임이라는 놈이 설오역에 도착하지만 어딘가 수상하다. 
      그렇게 찝찝한 기분으로 인수인계를 이어가던 두 사람 앞에 의문의 시신이 나타나는데... 
      “여기서 일어난 일 아무한테도 이야기 안 할게요.”`,
    like: false,
  },
  {
    id: 2,
    title: "왕과 사는 남자",
    poster: "/images/왕사남.jpg",
    genre: ["드라마"],
    rating: "12세",
    date: "2026",
    status: "상영종료",
    runtime: "117분",
    score: 4.5,
    director: "장항준",
    like: false,
  },
  {
    id: 3,
    title: "극한직업",
    poster: "/images/극한직업.jpg",
    genre: ["코미디"],
    rating: "15세",
    date: "2019",
    status: "상영종료",
    runtime: "111분",
    score: 4.5,
    director: "이병헌",
    like: false,
  },
  {
    id: 4,
    title: "타짜",
    poster: "/images/타짜.jpg",
    genre: ["드라마"],
    rating: "19세",
    date: "2006",
    status: "상영종료",
    runtime: "139분",
    score: 4.5,
    director: "최동훈",
    like: false,
  },
];
