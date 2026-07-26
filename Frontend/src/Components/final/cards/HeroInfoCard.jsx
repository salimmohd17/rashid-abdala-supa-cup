export const HeroInfoCard = ({
  title,
  value,
  icon: Icon,
}) => {

  return (

    <article
      className="
        group
        flex
        items-center
        gap-5
        rounded-2xl
        border
        border-white/10
        bg-white/10
        p-6
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-amber-400/30
        hover:bg-white/15
      "
    >

      {/* Icon */}

      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-amber-500/20
          text-2xl
          text-amber-400
          transition-transform
          duration-500
          group-hover:scale-110
          group-hover:rotate-6
        "
      >

        <Icon />

      </div>

      {/* Content */}

      <div className="flex-1">

        <p
          className="
            text-xs
            font-semibold
            uppercase
            tracking-widest
            text-slate-400
          "
        >
          {title}
        </p>

        <p
          className="
            mt-1
            text-lg
            font-bold
            text-white
          "
        >
          {value}
        </p>

      </div>

    </article>

  );

};