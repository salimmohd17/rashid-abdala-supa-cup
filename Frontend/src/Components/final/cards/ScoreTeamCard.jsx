export const ScoreTeamCard = ({
  logo,
  name,
}) => {

  return (

    <article
      className="
        group
        text-center
      "
    >

      {/* Logo */}

      {logo ? (

        <div
          className="
            mx-auto
            flex
            h-36
            w-36
            items-center
            justify-center
            rounded-full
            border-4
            border-amber-100
            bg-white
            shadow-xl
            transition-all
            duration-500
            group-hover:scale-105
            group-hover:border-amber-300
          "
        >

          <img
            src={logo}
            alt={name}
            className="
              h-24
              w-24
              object-contain
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />

        </div>

      ) : (

        <div
          className="
            mx-auto
            flex
            h-36
            w-36
            items-center
            justify-center
            rounded-full
            border-4
            border-slate-200
            bg-slate-100
            text-4xl
            font-black
            text-slate-700
            shadow-xl
          "
        >
          FC
        </div>

      )}

      {/* Team Name */}

      <h3
        className="
          mt-8
          text-3xl
          font-black
          leading-tight
          text-slate-800
        "
      >
        {name}
      </h3>

      {/* Decorative Line */}

      <div
        className="
          mx-auto
          mt-5
          h-1
          w-14
          rounded-full
          bg-amber-500
          transition-all
          duration-500
          group-hover:w-24
        "
      />

    </article>

  );

};