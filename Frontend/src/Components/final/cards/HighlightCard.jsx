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
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <div className="relative">

        <img
          src={thumbnail}
          alt={title}
          className="
            h-64
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            bg-black/40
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
            "
          >
            <Icon />
          </div>
        </div>

      </div>

      <div className="space-y-4 p-6">

        <h3 className="text-xl font-black text-slate-800">
          {title}
        </h3>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2 text-slate-500">

            <BadgeIcon />

            <span>Highlight</span>

          </div>

          <div className="flex items-center gap-2 text-slate-500">

            <TimeIcon />

            <span>{duration}</span>

          </div>

        </div>

      </div>

    </button>
  );
};