import type { Review } from "../types";

export default function ReviewList(props: {
  review?: Review[];
  avr: number | string;
}) {
  return (
    <div id="review" className="m-7">
      <h1 className="flex mb-5 gap-4">
        <span className="text-2xl">
          <b>관객 리뷰 </b>
        </span>
        <span>
          평균 ⭐{props.avr}
          <span className="text-stone-300 text-xs">/5</span>
        </span>
      </h1>
      <div className="flex justify-between gap-4">
        {props.review
          ? props.review.map((review) => (
              <ul
                className="flex-1 p-2 border rounded-2xl bg-blue-950"
                key={review.user_name}
              >
                <li>
                  ⭐{review.user_score}
                  <span className="text-stone-300 text-xs">/5</span>
                </li>
                <li className="text-sm">{review.comment}</li>
                <li className="text-sm text-stone-400">{review.user_name}</li>
              </ul>
            ))
          : "리뷰가 존재하지 않습니다."}
      </div>
    </div>
  );
}
