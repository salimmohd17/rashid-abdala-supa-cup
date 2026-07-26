export const PlayerCard = ({
  number,
  name,
  position,
  image,
  icon: Icon,
  badgeIcon: BadgeIcon,
}) => {

  return (

    <article
      className="
        group
        flex
        items-center
        gap-5
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-amber-200
        hover:shadow-2xl
      "
    >

      {/* Player Image */}

      <div
        className="
          relative
          shrink-0
        "
      >

        {image ? (

          <img
            src={image}
            alt={name}
            className="
              h-16
              w-16
              rounded-full
              border-2
              border-amber-100
              object-cover
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />

        ) : (

          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-slate-100
              text-2xl
              text-slate-600
              transition-transform
              duration-500
              group-hover:scale-110
            "
          >

            <Icon />

          </div>

        )}

      </div>

      {/* Player Info */}

      <div className="flex-1">

        <h3
          className="
            text-lg
            font-black
            text-slate-800
          "
        >
          {name}
        </h3>

        <p
          className="
            mt-1
            text-sm
            font-medium
            uppercase
            tracking-wide
            text-slate-500
          "
        >
          {position}
        </p>

      </div>

      {/* Jersey Number */}

      <div
        className="
          flex
          items-center
          gap-2
          rounded-full
          bg-amber-100
          px-4
          py-2
          font-bold
          text-amber-700
          transition-all
          duration-500
          group-hover:bg-amber-500
          group-hover:text-white
        "
      >

        <BadgeIcon />

        <span>

          #{number}

        </span>

      </div>

    </article>

  );

};