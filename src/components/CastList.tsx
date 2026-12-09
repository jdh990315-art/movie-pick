import type { CastMember } from "../types";

export default function CastList(props: { cast?: CastMember[] }) {
  return (
    <div id="cast" className="m-7">
      <h1 className="mb-5 text-2xl">
        <b>출연진</b>
      </h1>
      <div className="flex justify-between gap-4">
        {props.cast
          ? props.cast.map((cast) => (
              <ul
                className="flex-1 p-2 border rounded-2xl bg-blue-950
            "
                key={cast.name}
              >
                <ul className="flex">
                  <span>
                    {cast.name}{" "}
                    <span className="text-sm text-stone-400">
                      {cast.gender}
                    </span>
                  </span>
                </ul>
                <li className="text-sm text-stone-400">{cast.role}</li>
              </ul>
            ))
          : "출연진 정보가 없습니다."}
      </div>
    </div>
  );
}
