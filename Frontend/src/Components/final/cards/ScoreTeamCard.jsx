export const ScoreTeamCard = ({
  logo,
  name,
}) => {
  return (
    <article className="text-center">

      {logo ? (

        <img
          src={logo}
          alt={name}
          className="mx-auto h-28 w-28 object-contain"
        />

      ) : (

        <div
          className="
            mx-auto
            flex
            h-28
            w-28
            items-center
            justify-center
            rounded-full
            bg-slate-100
            text-3xl
            font-black
            text-slate-700
          "
        >
          FC
        </div>

      )}

      <h3 className="mt-5 text-3xl font-black text-slate-800">
        {name}
      </h3>

    </article>
  );
};