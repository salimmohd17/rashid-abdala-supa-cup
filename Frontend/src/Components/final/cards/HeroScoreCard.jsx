export const HeroScoreCard = ({
  homeLogo,
  homeTeam,
  awayLogo,
  awayTeam,
  score,
}) => {
  return (
    <div
      className="
        mt-12
        rounded-3xl
        border
        border-white/20
        bg-white/10
        p-8
        backdrop-blur-xl
      "
    >
      <div className="grid items-center gap-8 md:grid-cols-3">

        <div className="text-center">

          <img
            src={homeLogo}
            alt={homeTeam}
            className="mx-auto h-24 w-24 object-contain"
          />

          <h2 className="mt-4 text-3xl font-black text-white">
            {homeTeam}
          </h2>

        </div>

        <div className="text-center">

          <h2 className="text-6xl font-black text-amber-400">
            {score}
          </h2>

          <p className="mt-3 uppercase tracking-[6px] text-slate-300">
            Full Time
          </p>

        </div>

        <div className="text-center">

          {awayLogo ? (
            <img
              src={awayLogo}
              alt={awayTeam}
              className="mx-auto h-24 w-24 object-contain"
            />
          ) : (
            <div
              className="
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-white/20
                text-3xl
                font-black
                text-white
              "
            >
              FC
            </div>
          )}

          <h2 className="mt-4 text-3xl font-black text-white">
            {awayTeam}
          </h2>

        </div>

      </div>
    </div>
  );
};