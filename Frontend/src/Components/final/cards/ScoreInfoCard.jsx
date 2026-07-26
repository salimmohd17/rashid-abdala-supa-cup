export const ScoreInfoCard = ({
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
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-md
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-amber-200
        hover:shadow-xl
      "
    >

      {/* Icon */}

      <div
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-amber-100
          text-2xl
          text-amber-500
          shadow-md
          transition-all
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
            font-bold
            uppercase
            tracking-[3px]
            text-slate-500
          "
        >
          {title}
        </p>

        <h3
          className="
            mt-2
            text-lg
            font-black
            leading-tight
            text-slate-800
          "
        >
          {value}
        </h3>

        {/* Decorative Line */}

        <div
          className="
            mt-4
            h-1
            w-10
            rounded-full
            bg-amber-500
            transition-all
            duration-500
            group-hover:w-16
          "
        />

      </div>

    </article>

  );

};