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

    <article
      className="
        group
        relative
        flex
        gap-6
      "
    >

      {/* Timeline Indicator */}

      <div
        className="
          flex
          flex-col
          items-center
        "
      >

        <div
          className={`
            relative
            z-10
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            text-2xl
            shadow-lg
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:rotate-6
            ${color}
          `}
        >

          <Icon />

        </div>

        <div
          className="
            mt-3
            w-1
            flex-1
            rounded-full
            bg-gradient-to-b
            from-amber-400
            via-amber-500
            to-slate-200
          "
        />

      </div>

      {/* Event Card */}

      <div
        className="
          flex-1
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-7
          shadow-lg
          transition-all
          duration-500
          group-hover:-translate-y-1
          group-hover:border-amber-200
          group-hover:shadow-2xl
        "
      >

        {/* Header */}

        <div
          className="
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
          "
        >

          <h3
            className="
              text-2xl
              font-black
              text-slate-800
            "
          >
            {title}
          </h3>

          <span
            className="
              rounded-full
              bg-amber-100
              px-5
              py-2
              text-sm
              font-bold
              text-amber-700
            "
          >
            {minute}'
          </span>

        </div>

        {/* Player */}

        {player && (

          <p
            className="
              mt-5
              text-lg
              font-bold
              text-slate-800
            "
          >
            {player}
          </p>

        )}

        {/* Team */}

        {team && (

          <p
            className="
              mt-2
              text-sm
              font-semibold
              uppercase
              tracking-[2px]
              text-amber-500
            "
          >
            {team}
          </p>

        )}

        {/* Description */}

        {description && (

          <p
            className="
              mt-5
              leading-8
              text-slate-600
            "
          >
            {description}
          </p>

        )}

        {/* Bottom Accent */}

        <div
          className="
            mt-6
            h-1
            w-12
            rounded-full
            bg-amber-500
            transition-all
            duration-500
            group-hover:w-24
          "
        />

      </div>

    </article>

  );

};