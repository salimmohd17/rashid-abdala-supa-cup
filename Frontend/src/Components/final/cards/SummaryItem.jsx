export const SummaryItem = ({
  label,
  value,
}) => {

  return (

    <div
      className="
        group
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-sm
        transition-all
        duration-500
        hover:bg-white/10
        hover:-translate-y-1
      "
    >

      {/* Label */}

      <p
        className="
          text-xs
          font-bold
          uppercase
          tracking-[3px]
          text-amber-400
        "
      >
        {label}
      </p>

      {/* Value */}

      <h4
        className="
          mt-4
          text-3xl
          font-black
          leading-tight
          text-white
        "
      >
        {value}
      </h4>

      {/* Decorative Line */}

      <div
        className="
          mt-5
          h-1
          w-12
          rounded-full
          bg-amber-500
          transition-all
          duration-500
          group-hover:w-20
        "
      />

    </div>

  );

};