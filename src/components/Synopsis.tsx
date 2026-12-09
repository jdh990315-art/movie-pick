export default function Synopsis(props: { synopsis?: string }) {
  return (
    <div className="m-7">
      <h1 className="mb-5">
        <b className="text-2xl">줄거리</b>
      </h1>
      <p>{props.synopsis}</p>
    </div>
  );
}
