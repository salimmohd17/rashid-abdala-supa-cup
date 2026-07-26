export const AwardCard = ({
  title,
  value,
  icon: Icon,
  color,
  bg,
}) => {

  return (

    <article
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        text-center
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-amber-200
        hover:shadow-2xl
      "
    >

      {/* Top Accent */}

      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-full
          bg-gradient-to-r
          from-amber-500
          to-orange-500
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Icon */}

      <div
        className={`
          mx-auto
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          text-4xl
          shadow-md
          transition-transform
          duration-500
          group-hover:scale-110
          ${bg}
          ${color}
        `}
      >

        <Icon />

      </div>

      {/* Title */}

      <h3
        className="
          mt-6
          text-xl
          font-black
          text-slate-900
        "
      >
        {title}
      </h3>

      {/* Divider */}

      <div
        className="
          mx-auto
          mt-4
          h-1
          w-12
          rounded-full
          bg-amber-500
        "
      />

      {/* Value */}

      <p
        className="
          mt-5
          text-base
          font-semibold
          leading-7
          text-slate-600
        "
      >
        {value || "Not Available"}
      </p>

    </article>

  );

};