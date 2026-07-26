export const HighlightCard = ({
  title,
  thumbnail,
  duration,
  icon: Icon,
  badgeIcon: BadgeIcon,
  timeIcon: TimeIcon,
  onClick,
}) => {

  return (

    <button
      onClick={onClick}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        text-left
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >

      {/* Thumbnail */}

      <div className="relative overflow-hidden">

        <img
          src={thumbnail}
          alt={title}
          className="
            h-64
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Gradient */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/80
            via-black/30
            to-transparent
          "
        />

        {/* Play Button */}

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
          "
        >

          <div
            className="
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-white/90
              text-5xl
              text-red-600
              shadow-xl
              transition-all
              duration-500
              group-hover:scale-110
            "
          >

            <Icon />

          </div>

        </div>

        {/* Duration */}

        <div
          className="
            absolute
            right-4
            top-4
            rounded-full
            bg-black/70
            px-3
            py-1
            text-xs
            font-bold
            text-white
            backdrop-blur
          "
        >

          {duration}

        </div>

      </div>

      {/* Content */}

      <div className="space-y-5 p-6">

        <h3
          className="
            line-clamp-2
            text-xl
            font-black
            text-slate-800
          "
        >
          {title}
        </h3>

        <div
          className="
            flex
            items-center
            justify-between
            border-t
            border-slate-100
            pt-4
          "
        >

          <div
            className="
              flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-red-600
            "
          >

            <BadgeIcon />

            Highlight

          </div>

          <div
            className="
              flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-slate-500
            "
          >

            <TimeIcon />

            {duration}

          </div>

        </div>

      </div>

    </button>

  );

};