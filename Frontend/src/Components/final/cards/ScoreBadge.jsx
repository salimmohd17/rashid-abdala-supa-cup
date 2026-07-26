export const ScoreBadge = ({
  score,
}) => {

  return (

    <div
      className="
        relative
        text-center
      "
    >

      {/* Top Label */}

      <span
        className="
          inline-block
          rounded-full
          bg-amber-100
          px-5
          py-2
          text-xs
          font-bold
          uppercase
          tracking-[4px]
          text-amber-600
        "
      >
        Grand Final
      </span>

      {/* Score */}

      <div className="relative mt-8">

        <h2
          className="
            text-7xl
            md:text-8xl
            font-black
            tracking-tight
            text-amber-500
            drop-shadow-lg
          "
        >
          {score}
        </h2>

        {/* Decorative Circle */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            -z-10
            h-36
            w-36
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-amber-100
            blur-3xl
            opacity-70
          "
        />

      </div>

      {/* Full Time */}

      <p
        className="
          mt-5
          text-sm
          font-bold
          uppercase
          tracking-[8px]
          text-slate-500
        "
      >
        Full Time
      </p>

      {/* Divider */}

      <div
        className="
          mx-auto
          mt-6
          h-1
          w-20
          rounded-full
          bg-gradient-to-r
          from-amber-400
          via-amber-500
          to-orange-500
        "
      />

    </div>

  );

};