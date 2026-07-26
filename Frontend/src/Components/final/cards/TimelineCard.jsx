export const TimelineCard = ({
  minute,
  title,
  description,
  player,
  team,
  icon: Icon,
  color,
}) => {
  return (
    <article className="relative flex gap-6">

      <div className="flex flex-col items-center">

        <div
          className={`
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            text-2xl
            ${color}
          `}
        >
          <Icon />
        </div>

        <div className="mt-2 h-full w-1 rounded-full bg-slate-200" />

      </div>

      <div
        className="
          flex-1
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          shadow-lg
        "
      >

        <div className="flex items-center justify-between">

          <h3 className="text-xl font-black text-slate-800">
            {title}
          </h3>

          <span
            className="
              rounded-full
              bg-amber-100
              px-4
              py-1
              font-bold
              text-amber-700
            "
          >
            {minute}'
          </span>

        </div>

        {player && (
          <p className="mt-4 font-semibold text-slate-700">
            {player}
          </p>
        )}

        {team && (
          <p className="mt-1 text-sm text-slate-500">
            {team}
          </p>
        )}

        {description && (
          <p className="mt-4 leading-7 text-slate-600">
            {description}
          </p>
        )}

      </div>

    </article>
  );
};