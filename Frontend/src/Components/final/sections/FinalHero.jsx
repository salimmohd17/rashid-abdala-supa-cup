import { FaTrophy } from "react-icons/fa";

import { HeroInfoCard, HeroScoreCard } from "../cards";
import { getHeroInfo, getHeroScore } from "../../../data/champions/hero";

export const FinalHero = ({ team }) => {
  const heroInfo = getHeroInfo(team);
  const heroScore = getHeroScore(team);

  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl">

      <img
        src={team.coverImage}
        alt={team.team}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/60" />

      <div className="relative z-10 px-8 py-20 md:px-14">

        <div className="inline-flex items-center gap-3 rounded-full bg-amber-500 px-5 py-2 font-bold text-white shadow-lg">

          <FaTrophy />

          GRAND FINAL

        </div>

        <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl">
          {team.coverTitle}
        </h1>

        <p className="mt-5 text-xl font-semibold text-amber-400">
          {team.slogan}
        </p>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-200">
          {team.description}
        </p>

        <HeroScoreCard {...heroScore} />

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {heroInfo.map((item) => (

            <HeroInfoCard
              key={item.title}
              {...item}
            />

          ))}

        </div>

      </div>

    </section>
  );
};