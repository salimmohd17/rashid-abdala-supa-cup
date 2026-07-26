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
        flex
        items-center
        gap-4
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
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
            object-cover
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
          "
        >
          <Icon />
        </div>
      )}

      <div className="flex-1">

        <h3 className="font-black text-slate-800">
          {name}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {position}
        </p>

      </div>

      <div
        className="
          flex
          items-center
          gap-2
          rounded-full
          bg-amber-100
          px-3
          py-2
          text-amber-700
        "
      >
        <BadgeIcon />

        <span className="font-bold">
          #{number}
        </span>

      </div>

    </article>
  );
};