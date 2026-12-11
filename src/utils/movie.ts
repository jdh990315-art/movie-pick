import type { Review } from "../types";

export function getAverage(review: Review[] | undefined) {
  const scoreSum = review
    ? review.reduce((sum, score) => sum + score.user_score, 0)
    : 0;
  const avr =
    review && review.length > 0
      ? (scoreSum / review.length).toFixed(1)
      : "리뷰가 존재하지 않습니다.";
  return avr;
}
