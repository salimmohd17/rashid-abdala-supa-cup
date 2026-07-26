export const OfficialCard = ({
  title,
  value,
  icon: Icon,
  color,
}) => {

  return (

    <article
      className="
        group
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

      {/* Icon */}

      <div
        className="
          mx-auto
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          bg-slate-50
          shadow-md
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:rotate-6
        "
      >

        <Icon
          className={`
            text-4xl
            ${color}
          `}
        />

      </div>

      {/* Title */}

      <p
        className="
          mt-8
          text-xs
          font-bold
          uppercase
          tracking-[3px]
          text-slate-500
        "
      >
        {title}
      </p>

      {/* Name */}

      <h3
        className="
          mt-3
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
          mx-auto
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