export default function Header() {
  return (
    // <div className="min-h-screen bg-stone-600">
    //   {/* 상단 헤더: 제목과 소개, 출연진, 리뷰 */}

    <header className="bg-stone-900 px-1 py-1 text-white flex justify-between">
      <p className="font-semibold tracking-widest text-amber-300 ml-7">
        MOVIE PICK
      </p>
      <div>
        <ul className="text-sm font-semibold tracking-widest gap-5 flex mr-5">
          <li>
            <a href="#intro">소개</a>
          </li>
          <li>
            <a href="cast">출연진</a>
          </li>
          <li>
            <a href="review">리뷰</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
