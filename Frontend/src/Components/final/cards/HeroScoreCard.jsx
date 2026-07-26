export const HeroScoreCard = ({
  homeLogo,
  homeTeam,
  awayLogo,
  awayTeam,
  score,
}) => {

  return (

    <section
      className="
        mt-14
        overflow-hidden
        rounded-3xl
        border
        border-white/15
        bg-white/10
        p-8
        shadow-2xl
        backdrop-blur-xl
      "
    >

      <div
        className="
          grid
          items-center
          gap-10
          md:grid-cols-3
        "
      >

        {/* Home Team */}

        <div className="group text-center">

          <div
            className="
              mx-auto
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              bg-white
              shadow-xl
              transition-transform
              duration-500
              group-hover:scale-110
            "
          >

            <img
              src={homeLogo}
              alt={homeTeam}
              className="
                h-20
                w-20
                object-contain
              "
            />

          </div>

          <h2
            className="
              mt-5
              text-3xl
              font-black
              text-white
            "
          >
            {homeTeam}
          </h2>

        </div>

        {/* Score */}

        <div className="text-center">

          <p
            className="
              mb-3
              text-sm
              font-bold
              uppercase
              tracking-[6px]
              text-amber-400
            "
          >
            Grand Final
          </p>

          <h2
            className="
              text-7xl
              font-black
              tracking-wide
              text-amber-400
              drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]
            "
          >
            {score}
          </h2>

          <div
            className="
              mx-auto
              mt-4
              h-1
              w-16
              rounded-full
              bg-amber-500
            "
          />

          <p
            className="
              mt-5
              text-sm
              font-semibold
              uppercase
              tracking-[6px]
              text-slate-300
            "
          >
            Full Time
          </p>

          <div
            className="
              mt-6
              inline-flex
              items-center
              rounded-full
              border
              border-white/20
              bg-white/10
              px-5
              py-2
              text-sm
              font-bold
              text-white
            "
          >
            VS
          </div>

        </div>

        {/* Away Team */}

        <div className="group text-center">

          <div
            className="
              mx-auto
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              bg-white
              shadow-xl
              transition-transform
              duration-500
              group-hover:scale-110
            "
          >

            {awayLogo ? (

              <img
                src={awayLogo}
                alt={awayTeam}
                className="
                  h-20
                  w-20
                  object-contain
                "
              />

            ) : (

              <div
                className="
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-full
                  bg-slate-200
                  text-3xl
                  font-black
                  text-slate-700
                "
              >
                FC
              </div>

            )}

          </div>

          <h2
            className="
              mt-5
              text-3xl
              font-black
              text-white
            "
          >
            {awayTeam}
          </h2>

        </div>

      </div>

    </section>

  );

};