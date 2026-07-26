export const MatchInfoCard = ({
  icon: Icon,
  title,
  value,
  color,
  bg,
}) => {

  return (

    <article
      className="
        group
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-7
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-amber-200
        hover:shadow-2xl
      "
    >

      {/* Icon */}

      <div
        className={`
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          text-2xl
          shadow-md
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:rotate-6
          ${bg}
          ${color}
        `}
      >

        <Icon />

      </div>

      {/* Label */}

      <p
        className="
          mt-6
          text-xs
          font-bold
          uppercase
          tracking-[3px]
          text-slate-500
        "
      >
        {title}
      </p>

      {/* Value */}

      <h3
        className="
          mt-3
          break-words
          text-2xl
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
          mt-6
          h-1
          w-12
          rounded-full
          bg-amber-500
          transition-all
          duration-500
          group-hover:w-20
        "
      />

    </article>

  );

};