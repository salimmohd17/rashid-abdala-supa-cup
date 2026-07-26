export const ComparisonRow = ({
  label,
  home,
  away,
}) => {

  const homeValue = Number(home);
  const awayValue = Number(away);

  const total = homeValue + awayValue;

  const homeWidth =
    total > 0
      ? `${(homeValue / total) * 100}%`
      : "50%";

  const awayWidth =
    total > 0
      ? `${(awayValue / total) * 100}%`
      : "50%";

  const homeWon = homeValue > awayValue;
  const awayWon = awayValue > homeValue;

  return (

    <article
      className="
        rounded-2xl
        border
        border-slate-100
        bg-slate-50
        p-5
        transition-all
        duration-300
        hover:bg-white
        hover:shadow-md
      "
    >

      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between
          gap-4
        "
      >

        <span
          className={`
            text-lg
            font-black
            ${
              homeWon
                ? "text-amber-600"
                : "text-slate-800"
            }
          `}
        >
          {home}
        </span>

        <span
          className="
            rounded-full
            bg-white
            px-4
            py-2
            text-xs
            font-bold
            uppercase
            tracking-[3px]
            text-slate-500
            shadow-sm
          "
        >
          {label}
        </span>

        <span
          className={`
            text-lg
            font-black
            ${
              awayWon
                ? "text-slate-900"
                : "text-slate-800"
            }
          `}
        >
          {away}
        </span>

      </div>

      {/* Progress */}

      <div
        className="
          mt-5
          flex
          h-4
          overflow-hidden
          rounded-full
          bg-slate-200
          shadow-inner
        "
      >

        <div
          style={{ width: homeWidth }}
          className="
            rounded-l-full
            bg-gradient-to-r
            from-amber-400
            to-amber-600
            transition-all
            duration-700
          "
        />

        <div
          style={{ width: awayWidth }}
          className="
            rounded-r-full
            bg-gradient-to-r
            from-slate-600
            to-slate-900
            transition-all
            duration-700
          "
        />

      </div>

    </article>

  );

};